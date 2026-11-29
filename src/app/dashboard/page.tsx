"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, Award, BriefcaseBusiness, Check, CheckCircle2, Circle, Clock3, Code2, LoaderCircle, MessageSquareText, Sparkles, Target, TrendingUp } from "lucide-react";
import { askLocalModel, subscribeToEngine, type EngineStatus } from "@/lib/llm-client";
import { certifications, getSkillGaps, getTargetRole, makeRoadmap, projectIdeas, ROLE_NAMES } from "@/lib/career-data";
import { loadCompletedTasks, loadProfile, saveCompletedTasks, saveProfile } from "@/lib/storage";
import type { InterviewEvaluation, InterviewQuestion, Profile, RoleRecommendation } from "@/types/career";

export default function DashboardPage() {
  const [profile, setProfile] = useState<Profile | null>(null);
  const [completed, setCompleted] = useState<string[]>([]);
  const [roles, setRoles] = useState<RoleRecommendation[]>([]);
  const [roleError, setRoleError] = useState("");
  const [roleAttempt, setRoleAttempt] = useState(0);
  const [engine, setEngine] = useState<EngineStatus>({ status: "idle", progress: 0, detail: "Waiting to initialize" });
  const [question, setQuestion] = useState<InterviewQuestion | null>(null);
  const [answer, setAnswer] = useState("");
  const [evaluation, setEvaluation] = useState<InterviewEvaluation | null>(null);
  const [interviewBusy, setInterviewBusy] = useState(false);
  const [interviewElapsedSeconds, setInterviewElapsedSeconds] = useState(0);
  const [interviewError, setInterviewError] = useState("");

  useEffect(() => {
    setProfile(loadProfile());
    setCompleted(loadCompletedTasks());
  }, []);

  useEffect(() => subscribeToEngine(setEngine, false), []);
  useEffect(() => {
    if (!interviewBusy) return;
    const timer = window.setInterval(() => setInterviewElapsedSeconds((elapsed) => elapsed + 1), 1000);
    return () => window.clearInterval(timer);
  }, [interviewBusy]);

  const activeRole = profile ? getTargetRole(profile) : "";
  const gaps = useMemo(() => profile ? getSkillGaps(profile, activeRole) : [], [profile, activeRole]);
  const roadmap = useMemo(() => profile ? makeRoadmap(profile, activeRole) : [], [profile, activeRole]);
  const totalTasks = roadmap.reduce((count, phase) => count + phase.tasks.length, 0);
  const completedForPlan = roadmap.reduce((count, phase) => count + phase.tasks.filter((task) => completed.includes(task.id)).length, 0);
  const readiness = profile ? Math.min(100, Math.round((profile.skills.length / Math.max(1, profile.skills.length + gaps.length) * 55) + (completedForPlan / Math.max(1, totalTasks) * 45))) : 0;
  const interviewProgress = engine.status === "loading"
    ? `Preparing local model · ${engine.progress}%`
    : engine.status === "generating"
      ? `Generating question · ${Math.max(interviewElapsedSeconds, engine.elapsedSeconds ?? 0)}s`
      : "Starting local model…";

  useEffect(() => {
    if (!profile || !profile.recommendRoles) return;
    let active = true;
    setRoles([]);
    setRoleError("");
    askLocalModel<{ roles: RoleRecommendation[] }>("roles", {
      education: profile.education,
      year: profile.year,
      skills: profile.skills,
      interests: profile.interests,
      hoursPerWeek: profile.hoursPerWeek,
      targetWeeks: profile.targetWeeks,
      availableRoles: ROLE_NAMES,
    }).then((result) => {
      if (active) setRoles(result.roles.slice(0, 3));
    }).catch((error: Error) => {
      if (active) setRoleError(error.message);
    });
    return () => { active = false; };
  }, [profile, roleAttempt]);

  function chooseRole(role: string) {
    if (!profile) return;
    const updated = { ...profile, targetRole: role, recommendRoles: false };
    saveProfile(updated);
    setProfile(updated);
  }

  function toggleTask(id: string) {
    const updated = completed.includes(id) ? completed.filter((taskId) => taskId !== id) : [...completed, id];
    setCompleted(updated);
    saveCompletedTasks(updated);
  }

  async function nextQuestion() {
    if (!profile) return;
    setInterviewElapsedSeconds(0);
    setInterviewBusy(true);
    setInterviewError("");
    setEvaluation(null);
    setAnswer("");
    try {
      const result = await askLocalModel<InterviewQuestion>("question", { role: activeRole, education: profile.education, year: profile.year, skills: profile.skills, skillGaps: gaps });
      setQuestion(result);
    } catch (error) {
      setInterviewError(error instanceof Error ? error.message : "Could not generate an interview question.");
    } finally {
      setInterviewBusy(false);
    }
  }

  async function evaluateAnswer() {
    if (!profile || !question || !answer.trim()) return;
    setInterviewElapsedSeconds(0);
    setInterviewBusy(true);
    setInterviewError("");
    try {
      const result = await askLocalModel<InterviewEvaluation>("evaluate", { role: activeRole, question: question.question, context: question.context, answer: answer.trim(), skillGaps: gaps });
      setEvaluation(result);
    } catch (error) {
      setInterviewError(error instanceof Error ? error.message : "Could not evaluate your answer.");
    } finally {
      setInterviewBusy(false);
    }
  }

  if (!profile) {
    return <div className="page-shell dashboard-empty"><div className="empty-icon"><Target size={24} /></div><h1>Your plan starts with you.</h1><p>Share a few details to get a personalized placement roadmap.</p><Link className="primary-button" href="/">Set up your profile <ArrowRight size={16} /></Link></div>;
  }

  return (
    <div className="page-shell dashboard-shell">
      <div className="dashboard-topline"><Link href="/" className="back-link"><ArrowLeft size={15} /> Edit your profile</Link><span className="private-note"><span className="private-dot" /> Private · stored on this device</span></div>
      <section className="dashboard-hero">
        <div><div className="eyebrow"><span className="eyebrow-line" /> YOUR PLACEMENT NAVIGATOR</div><h1>{profile.recommendRoles ? "Discover your best-fit role." : "Your next move, mapped."}</h1><p>{profile.education} · {profile.year} <span className="hero-separator">/</span> {profile.hoursPerWeek} hrs/week <span className="hero-separator">/</span> {profile.targetWeeks}-week plan</p></div>
        <div className="readiness-card">
          <div className="readiness-ring" style={{ "--readiness": `${readiness}%` } as React.CSSProperties}><div className="readiness-inner"><strong>{readiness}<small>%</small></strong><span>READY</span></div></div>
          <div><div className="readiness-caption">Placement readiness</div><div className="readiness-sub">{completedForPlan} of {totalTasks} milestones complete</div></div>
        </div>
      </section>

      {profile.recommendRoles ? (
        <section className="content-section role-discovery">
          <div className="section-title-row"><div><div className="section-kicker">ROLE DISCOVERY · POWERED BY LOCAL AI</div><h2>Where could your strengths take you?</h2><p className="section-description">Qwen evaluates your interests and current skills on this device. Choose a direction to unlock a tailored roadmap.</p></div><Sparkles className="title-icon" size={22} /></div>
          {roles.length ? <div className="role-card-grid">{roles.map((role, index) => <article className="role-card" key={`${role.title}-${index}`}><div className="role-card-top"><span className="role-index">0{index + 1}</span><span className="fit-score"><TrendingUp size={13} /> {role.fitScore}% fit</span></div><h3>{role.title}</h3><p>{role.reason}</p><button className="text-action" onClick={() => chooseRole(role.title)}>Lock in this target <ArrowRight size={14} /></button></article>)}</div> : roleError ? <div className="inline-error"><span>{roleError}</span><button className="secondary-button" onClick={() => setRoleAttempt((attempt) => attempt + 1)}>Retry</button></div> : <div className="loading-panel"><div className="loading-line"><LoaderCircle size={16} className="spin" /><span>{engine.status === "generating" ? `Your local model is thinking${engine.elapsedSeconds ? ` · ${engine.elapsedSeconds}s` : ""}. It is generating role matches on this device.` : engine.status === "loading" ? `Preparing the local model · ${engine.progress}%` : "Preparing your personalized role matches…"}</span></div><div className={`loading-progress ${engine.status === "generating" ? "loading-progress-generating" : ""}`}><span style={{ width: engine.status === "generating" ? undefined : `${engine.progress}%` }} /></div><div className="quick-role-picker"><span>Prefer not to wait? Choose a target role now.</span><div>{ROLE_NAMES.map((role) => <button key={role} onClick={() => chooseRole(role)}>{role}<ArrowRight size={13} /></button>)}</div></div></div>}
        </section>
      ) : (
        <>
          <section className="content-section">
            <div className="section-title-row"><div><div className="section-kicker">YOUR TARGET ROLE</div><h2>{activeRole}</h2><p className="section-description">A focused skills, credentials, and portfolio plan — paced for {profile.hoursPerWeek} hours each week.</p></div><span className="role-icon"><BriefcaseBusiness size={19} /></span></div>
            <div className="gap-grid">
              <article className="gap-card gap-existing"><div className="gap-card-heading"><span className="gap-icon"><CheckCircle2 size={16} /></span><span>YOUR BASELINE</span><span className="gap-count">{profile.skills.length}</span></div><h3>Skills you bring</h3><p>Use these as evidence in your portfolio and interviews.</p><div className="skill-list">{profile.skills.length ? profile.skills.map((skill) => <span className="skill-pill known-skill" key={skill}><Check size={12} />{skill}</span>) : <span className="muted-copy">No skills added yet — update your profile to personalize this list.</span>}</div></article>
              <article className="gap-card gap-missing"><div className="gap-card-heading"><span className="gap-icon"><Target size={16} /></span><span>YOUR NEXT GAPS</span><span className="gap-count">{gaps.length}</span></div><h3>Skills to demonstrate</h3><p>Prioritized capabilities commonly expected for {activeRole} roles.</p><div className="skill-list">{gaps.length ? gaps.map((skill) => <span className="skill-pill gap-skill" key={skill}>{skill}</span>) : <span className="muted-copy">Your baseline covers the listed core skills. Build stronger evidence through the roadmap.</span>}</div></article>
              <article className="gap-card gap-certs"><div className="gap-card-heading"><span className="gap-icon"><Award size={16} /></span><span>CREDENTIALS</span><span className="gap-count">{certifications(activeRole).length}</span></div><h3>Certifications to consider</h3><p>Optional credentials to validate role-relevant knowledge.</p><div className="cert-list">{certifications(activeRole).map((cert) => <div className="cert-item" key={cert.name}><div className="cert-item-head"><strong>{cert.name}</strong><span className="level-badge">{cert.level}</span></div><span>{cert.impact}</span></div>)}</div></article>
            </div>
          </section>

          <section className="content-section roadmap-section">
            <div className="section-title-row"><div><div className="section-kicker">YOUR {profile.targetWeeks}-WEEK EXECUTION PLAN</div><h2>Small milestones. Real momentum.</h2><p className="section-description">A time-boxed sequence built for your weekly capacity. Check off milestones as you complete them.</p></div><span className="section-meta"><Clock3 size={14} /> {profile.hoursPerWeek} hrs / week</span></div>
            <div className="roadmap-list">{roadmap.map((phase, index) => <article className="phase-card" key={phase.label}><div className="phase-marker"><span>{String(index + 1).padStart(2, "0")}</span><i /></div><div className="phase-content"><div className="phase-heading"><span className="phase-weeks">{phase.label}</span><span className="phase-progress">{phase.tasks.filter((task) => completed.includes(task.id)).length}/{phase.tasks.length} complete</span></div>{phase.tasks.map((task) => {const checked = completed.includes(task.id); return <label className={`task-row ${checked ? "task-row-done" : ""}`} key={task.id}><input type="checkbox" checked={checked} onChange={() => toggleTask(task.id)} /><span className="task-check">{checked ? <Check size={12} /> : <Circle size={14} />}</span><span className="task-copy"><strong>{task.title}</strong><small>{task.detail}</small></span></label>;})}</div></article>)}</div>
          </section>

          <section className="content-section portfolio-section">
            <div className="section-title-row"><div><div className="section-kicker">PORTFOLIO BUILDER</div><h2>Proof beats promises.</h2><p className="section-description">Three project briefs tailored to your role. Build evidence, not another tutorial completion badge.</p></div><Code2 className="title-icon" size={22} /></div>
            <div className="project-grid">{projectIdeas(activeRole).map((project, index) => <article className="project-card" key={project.title}><div className="project-card-top"><span className="project-number">PROJECT 0{index + 1}</span><span className="project-arrow"><ArrowRight size={15} /></span></div><h3>{project.title}</h3><div className="project-detail"><span>TECH STACK</span><p>{project.stack}</p></div><div className="project-detail"><span>CORE FEATURES</span><p>{project.features}</p></div><div className="resume-line"><span>RESUME IMPACT</span><p>“{project.impact}”</p></div></article>)}</div>
          </section>

          <section className="content-section interview-section">
            <div className="section-title-row"><div><div className="section-kicker">LOCAL AI · MOCK INTERVIEW</div><h2>Practice the conversation.</h2><p className="section-description">Your local hiring manager asks an original role-specific question and gives actionable feedback on your answer.</p></div><span className="interview-icon"><MessageSquareText size={19} /></span></div>
            <div className="interview-card">
              {!question ? <div className="interview-intro"><div className="interview-prompt-icon"><Sparkles size={18} /></div><div><h3>Ready when you are.</h3><p>Questions are generated for {activeRole} and your identified skill gaps. Your answer is evaluated locally.</p></div><button className="primary-button" onClick={nextQuestion} disabled={interviewBusy}>{interviewBusy ? <><LoaderCircle size={15} className="spin" /> {interviewProgress}</> : <>Start mock interview <ArrowRight size={15} /></>}</button></div> : <div className="interview-workspace"><div className="question-block"><span className="question-label">YOUR QUESTION</span><h3>{question.question}</h3><p>{question.context}</p></div>{evaluation ? <div className="evaluation-panel"><div className="score-banner"><div className="score-number">{evaluation.readinessScore}<span>/10</span></div><div><strong>Interview readiness</strong><p>A practice signal, not a hiring decision.</p></div></div>{evaluation.fallbackNotice && <p className="evaluation-fallback-note">{evaluation.fallbackNotice}</p>}<div className="evaluation-grid"><div><span className="evaluation-label">WHAT LANDED</span>{evaluation.strengths.map((item, index) => <p className="evaluation-item" key={`${item}-${index}`}><CheckCircle2 size={14} />{item}</p>)}</div><div><span className="evaluation-label">WORTH ADDING</span>{evaluation.missingConcepts.map((item, index) => <p className="evaluation-item missing-concept" key={`${item}-${index}`}><Target size={14} />{item}</p>)}</div></div><div className="ideal-response"><span className="evaluation-label">A STRONGER ANSWER COULD SOUND LIKE</span><p>{evaluation.idealResponse}</p></div><button className="secondary-button" onClick={nextQuestion} disabled={interviewBusy}>{interviewBusy ? <LoaderCircle size={14} className="spin" /> : <ArrowRight size={14} />} Next question</button></div> : <><label className="answer-label" htmlFor="interview-answer">Your answer</label><textarea id="interview-answer" className="answer-box" rows={5} value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Talk through your approach, trade-offs, and what you would verify…" /><div className="answer-actions"><span>Your answer stays in this browser session.</span><button className="primary-button" onClick={evaluateAnswer} disabled={interviewBusy || !answer.trim()}>{interviewBusy ? <><LoaderCircle size={15} className="spin" /> Evaluating…</> : <>Evaluate my answer <ArrowRight size={15} /></>}</button></div></>}</div>}
              {interviewError && <p className="inline-error interview-error">{interviewError}</p>}
            </div>
          </section>
        </>
      )}
      <footer className="page-footer"><span>PATHFINDER © {new Date().getFullYear()}</span><span>Built for your next chapter.</span></footer>
    </div>
  );
}
