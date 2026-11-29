"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, ChevronDown, Plus, Sparkles, Target, X } from "lucide-react";
import { DEMO_PROFILES } from "@/lib/career-data";
import { loadProfile, saveProfile } from "@/lib/storage";
import { INTERESTS, type Interest, type Profile } from "@/types/career";

const EMPTY_PROFILE: Profile = {
  education: "B.Tech CSE",
  year: "2nd Year",
  skills: [],
  interests: [],
  targetRole: "",
  recommendRoles: true,
  hoursPerWeek: 10,
  targetWeeks: 12,
};

const COMMON_SKILLS = ["Python", "JavaScript", "Java", "SQL", "HTML / CSS", "React", "Linux", "Networking", "Git", "AWS"];

export default function HomePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile>(EMPTY_PROFILE);
  const [customSkill, setCustomSkill] = useState("");

  useEffect(() => {
    const saved = loadProfile();
    if (saved) setProfile(saved);
  }, []);

  function toggleSkill(skill: string) {
    setProfile((current) => ({
      ...current,
      skills: current.skills.includes(skill)
        ? current.skills.filter((item) => item !== skill)
        : [...current.skills, skill],
    }));
  }

  function toggleInterest(interest: Interest) {
    setProfile((current) => ({
      ...current,
      interests: current.interests.includes(interest)
        ? current.interests.filter((item) => item !== interest)
        : [...current.interests, interest],
    }));
  }

  function addCustomSkill(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const skill = customSkill.trim();
    if (skill && !profile.skills.some((item) => item.toLowerCase() === skill.toLowerCase())) {
      setProfile((current) => ({ ...current, skills: [...current.skills, skill] }));
    }
    setCustomSkill("");
  }

  function startPlan() {
    saveProfile(profile);
    router.push("/dashboard");
  }

  return (
    <div className="page-shell home-shell">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> YOUR CAREER, WITH A CLEAR NEXT STEP</div>
          <h1>Turn your ambition<br />into a <span>placement plan.</span></h1>
          <p className="hero-description">Know what to learn, which certifications matter, and what to build next. A career navigator shaped around your goal — and private by design.</p>
          <div className="hero-proof"><span><Check size={14} /> No account needed</span><span><Check size={14} /> Your data stays here</span></div>
        </div>
        <div className="hero-orbit" aria-hidden="true">
          <div className="orbit-ring orbit-ring-one" /><div className="orbit-ring orbit-ring-two" />
          <div className="orbit-core"><Target size={31} /></div>
          <span className="orbit-node node-top">SKILLS</span><span className="orbit-node node-right">ROLE</span><span className="orbit-node node-bottom">PLAN</span>
        </div>
      </section>

      <section className="demo-section">
        <div className="section-kicker"><Sparkles size={14} /> TRY A DEMO PERSONA</div>
        <p>One click to pre-fill your diagnostic. Tweak anything before generating your plan.</p>
        <div className="demo-grid">
          {DEMO_PROFILES.map(({ label, profile: demo }) => (
            <button key={label} className={`demo-card ${profile.targetRole === demo.targetRole && profile.education === demo.education && profile.skills.length > 0 ? "demo-card-selected" : ""}`} onClick={() => setProfile({ ...demo })}>
              <span className="demo-card-icon"><Sparkles size={15} /></span><span>{label}</span><ArrowRight size={15} className="demo-arrow" />
            </button>
          ))}
        </div>
      </section>

      <section className="form-panel">
        <div className="form-heading">
          <div><div className="section-kicker">01 — YOUR STARTING POINT</div><h2>Let&apos;s map your next move.</h2></div>
          <span className="private-note"><span className="private-dot" /> Saved on this device</span>
        </div>

        <div className="form-grid">
          <label className="field">
            <span className="field-label">Education</span>
            <span className="select-wrap"><select value={profile.education} onChange={(event) => setProfile({ ...profile, education: event.target.value })}><option>B.Tech CSE</option><option>B.Tech IT</option><option>BCA</option><option>MCA</option><option>B.Sc Computer Science</option><option>Other / Self-taught</option></select><ChevronDown size={16} /></span>
          </label>
          <label className="field">
            <span className="field-label">Current year</span>
            <span className="select-wrap"><select value={profile.year} onChange={(event) => setProfile({ ...profile, year: event.target.value })}><option>1st Year</option><option>2nd Year</option><option>3rd Year</option><option>Final Year</option><option>Fresh Graduate</option><option>Career switcher</option></select><ChevronDown size={16} /></span>
          </label>
        </div>

        <div className="field-block">
          <div className="field-label">Skills you already have <span className="field-hint">Select all that apply</span></div>
          <div className="tag-row">{COMMON_SKILLS.map((skill) => <button key={skill} type="button" className={`skill-tag ${profile.skills.includes(skill) ? "skill-tag-active" : ""}`} onClick={() => toggleSkill(skill)}>{profile.skills.includes(skill) && <Check size={12} />}{skill}</button>)}</div>
          {profile.skills.filter((skill) => !COMMON_SKILLS.includes(skill)).map((skill) => <button className="skill-tag skill-tag-active custom-skill-tag" key={skill} onClick={() => toggleSkill(skill)}>{skill}<X size={12} /></button>)}
          <form className="add-skill" onSubmit={addCustomSkill}><input value={customSkill} onChange={(event) => setCustomSkill(event.target.value)} placeholder="Add another skill..." aria-label="Add a custom skill" /><button type="submit" aria-label="Add skill"><Plus size={15} /></button></form>
        </div>

        <div className="field-block">
          <div className="field-label">What are you curious about? <span className="field-hint">Choose a few</span></div>
          <div className="tag-row">{INTERESTS.map((interest) => <button key={interest} className={`interest-chip ${profile.interests.includes(interest) ? "interest-chip-active" : ""}`} onClick={() => toggleInterest(interest)}>{profile.interests.includes(interest) && <Check size={13} />}{interest}</button>)}</div>
        </div>

        <div className="field-block">
          <div className="field-label">Your target role</div>
          <input className={`text-input ${profile.recommendRoles ? "input-muted" : ""}`} value={profile.targetRole} disabled={profile.recommendRoles} onChange={(event) => setProfile({ ...profile, targetRole: event.target.value })} placeholder="e.g. Full-Stack Developer, Cloud Engineer" />
          <label className="toggle-row"><input type="checkbox" checked={profile.recommendRoles} onChange={(event) => setProfile({ ...profile, recommendRoles: event.target.checked, targetRole: event.target.checked ? "" : profile.targetRole })} /><span className="toggle-track" /><span>I&apos;m not sure — recommend best-fit roles</span></label>
        </div>

        <div className="field-block">
          <div className="field-label">Set a pace you can sustain</div>
          <div className="form-grid">
            <label className="field"><span className="field-sub-label">Hours per week <strong>{profile.hoursPerWeek} hrs</strong></span><input className="range-input" type="range" min="2" max="30" value={profile.hoursPerWeek} onChange={(event) => setProfile({ ...profile, hoursPerWeek: Number(event.target.value) })} /></label>
            <label className="field"><span className="field-sub-label">Target timeline <strong>{profile.targetWeeks} weeks</strong></span><input className="range-input" type="range" min="4" max="24" step="2" value={profile.targetWeeks} onChange={(event) => setProfile({ ...profile, targetWeeks: Number(event.target.value) })} /></label>
          </div>
        </div>
        <button className="primary-button submit-button" onClick={startPlan}>Build my placement plan <ArrowRight size={17} /></button>
        <p className="form-footnote">Your profile and progress are stored only in this browser. The AI model runs locally on your device.</p>
      </section>
      <footer className="page-footer"><span>PATHFINDER © {new Date().getFullYear()}</span><span>Make progress visible.</span></footer>
    </div>
  );
}
