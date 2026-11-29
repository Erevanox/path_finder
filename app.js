/**
 * CareerCraft AI - app.js
 * Comprehensive logic for the AI-Powered Career Development Platform
 * 
 * Features implemented:
 * 1. Single Page Application (SPA) navigation and top step indicator
 * 2. Form processing, validation, and browser storage in localStorage
 * 3. Career guidance calculation based on skills, interests, and chosen goal
 * 4. Interactive 5-question MCQs for selected programming skills
 * 5. Scoring & Skill level grading (Beginner, Intermediate, Advanced)
 * 6. Skill Gap Analysis (Strong = Green, Weak = Yellow, Missing = Red)
 * 7. Career readiness percentage calculation with animated progress bar
 * 8. Dynamic phase-based learning roadmap with free resources & practice tasks
 * 9. 4-5 curated beginner-friendly project suggestions
 * 10. Interactive checklist progress tracker saved persistently in localStorage
 */

// Global Application State
const AppState = {
    currentStep: "home",
    studentProfile: null,
    quizResults: {},       // { "Python": { score: 4, total: 5, level: "Advanced", answers: {} } }
    activeQuizSkill: null, // Current active tab in the quiz
    trackedProgress: {}    // { "topic_id": true/false }
};

// Storage Keys in browser localStorage
const STORAGE_KEYS = {
    PROFILE: "career_ai_student_profile",
    QUIZ: "career_ai_quiz_results",
    TRACKER: "career_ai_progress_tracker"
};

// ===================================================================
// 1. INITIALIZATION & STORAGE LOADING
// ===================================================================
document.addEventListener("DOMContentLoaded", () => {
    loadSavedData();
    setupEventListeners();
    updateNavigationUI();
});

/**
 * Loads stored data from the browser's localStorage if available
 */
function loadSavedData() {
    try {
        const savedProfile = localStorage.getItem(STORAGE_KEYS.PROFILE);
        if (savedProfile) {
            AppState.studentProfile = JSON.parse(savedProfile);
            populateFormFromProfile(AppState.studentProfile);
            updateUserHeaderPill(AppState.studentProfile.name);
        }

        const savedQuiz = localStorage.getItem(STORAGE_KEYS.QUIZ);
        if (savedQuiz) {
            AppState.quizResults = JSON.parse(savedQuiz);
        }

        const savedTracker = localStorage.getItem(STORAGE_KEYS.TRACKER);
        if (savedTracker) {
            AppState.trackedProgress = JSON.parse(savedTracker);
        }
    } catch (err) {
        console.error("Error reading localStorage:", err);
    }
}

/**
 * Updates the user's name badge in the top right corner
 */
function updateUserHeaderPill(name) {
    const pill = document.getElementById("userPill");
    const nameSpan = document.getElementById("navUserName");
    if (pill && nameSpan) {
        if (name) {
            nameSpan.textContent = name;
            pill.style.display = "flex";
        } else {
            pill.style.display = "none";
        }
    }
}

// ===================================================================
// 2. PAGE NAVIGATION & STEP INDICATOR
// ===================================================================

const STEP_ORDER = ["home", "form", "guidance", "quiz", "gap", "roadmap", "projects", "tracker"];

/**
 * Navigates to a specific page view
 */
function navigateTo(stepId) {
    if (!STEP_ORDER.includes(stepId)) return;

    // Guard: Don't allow skipping ahead past form if no profile exists
    if (!AppState.studentProfile && ["guidance", "quiz", "gap", "roadmap", "projects", "tracker"].includes(stepId)) {
        showToast("⚠️ Please fill out your profile details first!");
        navigateTo("form");
        return;
    }

    // Switch active view section
    document.querySelectorAll(".view-section").forEach(sec => sec.classList.remove("active"));
    const targetSection = document.getElementById(`view-${stepId}`);
    if (targetSection) {
        targetSection.classList.add("active");
    }

    AppState.currentStep = stepId;
    updateNavigationUI();
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Render view-specific content on arrival
    switch (stepId) {
        case "guidance":
            renderCareerGuidance();
            break;
        case "quiz":
            initializeQuizView();
            break;
        case "gap":
            renderSkillGapAnalysis();
            break;
        case "roadmap":
            renderRoadmap();
            break;
        case "projects":
            renderProjectSuggestions();
            break;
        case "tracker":
            renderProgressTracker();
            break;
    }
}

/**
 * Handles clicks on the top step indicator buttons
 */
function handleStepClick(stepId) {
    navigateTo(stepId);
}

/**
 * Updates the styling of the step indicator bar (active & completed states)
 */
function updateNavigationUI() {
    const currentIndex = STEP_ORDER.indexOf(AppState.currentStep);

    document.querySelectorAll(".step-item").forEach(item => {
        const itemStep = item.getAttribute("data-step");
        const itemIndex = STEP_ORDER.indexOf(itemStep);

        item.classList.remove("active", "completed");

        if (itemIndex === currentIndex) {
            item.classList.add("active");
        } else if (itemIndex < currentIndex) {
            item.classList.add("completed");
        }
    });
}

// ===================================================================
// 3. STUDENT PROFILE FORM HANDLING
// ===================================================================

/**
 * Submits the student profile form, saves to localStorage, and proceeds to guidance
 */
function handleProfileSubmit(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const qualification = document.getElementById("educationQual").value;
    const careerGoal = document.getElementById("careerGoal").value;

    // Get checked skills
    const skillCheckboxes = document.querySelectorAll('input[name="skills"]:checked');
    const selectedSkills = Array.from(skillCheckboxes).map(cb => cb.value);

    // Get checked interests
    const interestCheckboxes = document.querySelectorAll('input[name="interests"]:checked');
    const selectedInterests = Array.from(interestCheckboxes).map(cb => cb.value);

    // Basic Validation
    if (!name) {
        alert("Please enter your name.");
        return;
    }
    if (selectedSkills.length === 0) {
        alert("Please select at least one programming skill you have studied.");
        return;
    }
    if (selectedInterests.length === 0) {
        alert("Please select at least one tech interest.");
        return;
    }
    if (!careerGoal) {
        alert("Please choose your target career goal.");
        return;
    }

    // Save profile state
    AppState.studentProfile = {
        name,
        qualification,
        skills: selectedSkills,
        interests: selectedInterests,
        careerGoal,
        submittedAt: new Date().toISOString()
    };

    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(AppState.studentProfile));
    updateUserHeaderPill(name);
    showToast("✅ Profile saved successfully!");

    // Navigate to Career Guidance
    navigateTo("guidance");
}

/**
 * Pre-populates form fields if stored in localStorage
 */
function populateFormFromProfile(profile) {
    if (!profile) return;
    if (document.getElementById("studentName")) {
        document.getElementById("studentName").value = profile.name || "";
    }
    if (document.getElementById("educationQual")) {
        document.getElementById("educationQual").value = profile.qualification || "";
    }
    if (document.getElementById("careerGoal")) {
        document.getElementById("careerGoal").value = profile.careerGoal || "";
    }

    // Restore Skills checkboxes
    if (profile.skills) {
        document.querySelectorAll('input[name="skills"]').forEach(cb => {
            cb.checked = profile.skills.includes(cb.value);
        });
    }

    // Restore Interests checkboxes
    if (profile.interests) {
        document.querySelectorAll('input[name="interests"]').forEach(cb => {
            cb.checked = profile.interests.includes(cb.value);
        });
    }
}

// ===================================================================
// 4. CAREER GUIDANCE ENGINE
// ===================================================================

/**
 * Analyzes the student's inputs and renders guidance message + matching paths
 */
function renderCareerGuidance() {
    const profile = AppState.studentProfile;
    if (!profile) return;

    const career = CAREER_PROFILES[profile.careerGoal];
    if (!career) return;

    // 1. Personalized Guidance Banner
    const bannerContainer = document.getElementById("guidanceBanner");
    bannerContainer.innerHTML = `
        <div class="guidance-banner-icon">💡</div>
        <div class="guidance-banner-text">
            <h3>Welcome ${escapeHtml(profile.name)}! Here is your AI Career Brief</h3>
            <p>
                As a <strong>${escapeHtml(profile.qualification)}</strong> student, targeting <strong>${escapeHtml(profile.careerGoal)}</strong> is an awesome ambition. 
                ${career.guidance}
            </p>
        </div>
    `;

    // 2. Primary Career Focus Card
    const mainCard = document.getElementById("guidanceMainCard");
    const requiredSkillsHTML = career.requiredSkills.map(s => `<span class="skill-pill required">★ ${s}</span>`).join("");
    const goodToHaveHTML = career.goodToHave.map(s => `<span class="skill-pill">${s}</span>`).join("");

    mainCard.innerHTML = `
        <span class="guidance-header-badge">Target Career Match</span>
        <h3>${career.title}</h3>
        <p class="career-tagline">"${career.tagline}"</p>

        <div class="guidance-skills-section">
            <h4>Core Mandatory Skills:</h4>
            <div class="skills-pill-group">${requiredSkillsHTML}</div>
        </div>

        <div class="guidance-skills-section">
            <h4>Recommended Bonus Skills:</h4>
            <div class="skills-pill-group">${goodToHaveHTML}</div>
        </div>

        <div class="guidance-skills-section">
            <h4>Your Current Relevant Match:</h4>
            <p style="font-size: 0.92rem; color: #475569;">
                You already know: <strong>${profile.skills.join(", ")}</strong>. Next, take the skill quiz to measure your actual proficiency level!
            </p>
        </div>
    `;

    // 3. Alternative Career Recommendations based on interests
    const altContainer = document.getElementById("altCareersList");
    altContainer.innerHTML = "";

    const otherRoles = Object.keys(CAREER_PROFILES).filter(role => role !== profile.careerGoal);
    otherRoles.slice(0, 3).forEach(roleName => {
        const altRole = CAREER_PROFILES[roleName];
        
        // Calculate a light overlap score with student interests
        const overlapCount = altRole.matchInterests.filter(i => profile.interests.includes(i)).length;
        const fitScore = overlapCount > 0 ? "85% Fit" : "High Growth";

        const card = document.createElement("div");
        card.className = "alt-career-card";
        card.innerHTML = `
            <h4>
                <span>${altRole.title}</span>
                <span class="fit-badge">${fitScore}</span>
            </h4>
            <p>${altRole.tagline}</p>
        `;
        // Allow switching goal directly if interested!
        card.onclick = () => {
            if (confirm(`Would you like to switch your target career to ${altRole.title}?`)) {
                AppState.studentProfile.careerGoal = roleName;
                localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(AppState.studentProfile));
                renderCareerGuidance();
                showToast(`Switched career goal to ${roleName}`);
            }
        };
        altContainer.appendChild(card);
    });
}

// ===================================================================
// 5. SKILL QUIZ ENGINE
// ===================================================================

/**
 * Resolves the skills to be quizzed on based on user's selected skills
 * Note: If user selected "HTML" or "CSS", we quiz them on "HTML/CSS"
 */
function getQuizSkillsForStudent() {
    if (!AppState.studentProfile) return ["C"];

    const selected = AppState.studentProfile.skills;
    const quizSkills = new Set();

    selected.forEach(skill => {
        if (skill === "HTML" || skill === "CSS") {
            quizSkills.add("HTML/CSS");
        } else if (QUIZ_QUESTIONS[skill]) {
            quizSkills.add(skill);
        }
    });

    // Fallback if none matched
    if (quizSkills.size === 0) {
        quizSkills.add("C");
    }

    return Array.from(quizSkills);
}

/**
 * Initializes and renders the Skill Quiz view
 */
function initializeQuizView() {
    const quizSkills = getQuizSkillsForStudent();
    if (!AppState.activeQuizSkill || !quizSkills.includes(AppState.activeQuizSkill)) {
        AppState.activeQuizSkill = quizSkills[0];
    }

    // Render Skill Tabs
    const tabsContainer = document.getElementById("quizTabs");
    tabsContainer.innerHTML = "";

    quizSkills.forEach(skill => {
        const btn = document.createElement("button");
        btn.className = `quiz-tab-btn ${skill === AppState.activeQuizSkill ? "active" : ""}`;
        
        // If skill already finished, add completed indicator
        if (AppState.quizResults[skill] && AppState.quizResults[skill].isCompleted) {
            btn.classList.add("tab-completed");
        }

        btn.textContent = `${skill} Quiz`;
        btn.onclick = () => {
            AppState.activeQuizSkill = skill;
            initializeQuizView();
        };
        tabsContainer.appendChild(btn);
    });

    // Render questions for active skill
    renderQuizForSkill(AppState.activeQuizSkill);
    updateQuizSummaryBanner();
}

/**
 * Renders the 5 questions for the selected programming language
 */
function renderQuizForSkill(skill) {
    const container = document.getElementById("quizContainer");
    const questions = QUIZ_QUESTIONS[skill] || [];

    if (questions.length === 0) {
        container.innerHTML = `<p class="empty-state-text">No quiz questions found for ${skill}.</p>`;
        return;
    }

    // Retrieve or initialize saved answers for this skill
    if (!AppState.quizResults[skill]) {
        AppState.quizResults[skill] = {
            score: 0,
            total: questions.length,
            level: "Beginner",
            answers: {},
            isCompleted: false
        };
    }
    const skillData = AppState.quizResults[skill];

    let html = `
        <div style="margin-bottom: 20px; display: flex; align-items: center; justify-content: space-between;">
            <h3 style="font-size: 1.25rem; font-weight: 800;">${skill} Knowledge Assessment (5 MCQs)</h3>
            <span style="font-size: 0.88rem; color: #64748b; font-weight: 600;">
                Answered: ${Object.keys(skillData.answers).length} / ${questions.length}
            </span>
        </div>
    `;

    questions.forEach((q, qIndex) => {
        const savedAnswer = skillData.answers[q.id];
        const isAnswered = savedAnswer !== undefined;

        html += `
            <div class="question-box" id="qBox-${q.id}">
                <div class="question-number">Question ${qIndex + 1} of ${questions.length}</div>
                <div class="question-text">${escapeHtml(q.question)}</div>

                <div class="options-list">
                    ${q.options.map((optText, optIndex) => {
                        const letters = ["A", "B", "C", "D"];
                        let btnClass = "quiz-option-btn";

                        if (isAnswered) {
                            if (optIndex === q.answerIndex) {
                                btnClass += " correct";
                            } else if (optIndex === savedAnswer) {
                                btnClass += " incorrect";
                            }
                        } else if (savedAnswer === optIndex) {
                            btnClass += " selected";
                        }

                        return `
                            <button 
                                class="${btnClass}" 
                                onclick="handleAnswerSelection('${skill}', '${q.id}', ${optIndex})"
                                ${isAnswered ? "disabled" : ""}
                            >
                                <span class="opt-letter">${letters[optIndex]}</span>
                                <span>${escapeHtml(optText)}</span>
                            </button>
                        `;
                    }).join("")}
                </div>

                <div class="answer-explanation ${isAnswered ? "show" : ""}">
                    <strong>💡 Explanation:</strong> ${q.explanation}
                </div>
            </div>
        `;
    });

    container.innerHTML = html;
}

/**
 * Handles selecting an answer for a quiz question
 */
function handleAnswerSelection(skill, questionId, selectedIndex) {
    const questions = QUIZ_QUESTIONS[skill];
    const questionObj = questions.find(q => q.id === questionId);
    if (!questionObj) return;

    if (!AppState.quizResults[skill]) {
        AppState.quizResults[skill] = { score: 0, total: questions.length, level: "Beginner", answers: {}, isCompleted: false };
    }

    const skillData = AppState.quizResults[skill];
    skillData.answers[questionId] = selectedIndex;

    // Recalculate score for this language
    let correctCount = 0;
    questions.forEach(q => {
        if (skillData.answers[q.id] === q.answerIndex) {
            correctCount++;
        }
    });

    skillData.score = correctCount;
    skillData.total = questions.length;

    // Calculate Proficiency Level:
    // 4-5/5 (80-100%) = Advanced
    // 2-3/5 (40-60%) = Intermediate
    // 0-1/5 (0-20%) = Beginner
    const pct = (correctCount / questions.length) * 100;
    if (pct >= 80) {
        skillData.level = "Advanced";
    } else if (pct >= 40) {
        skillData.level = "Intermediate";
    } else {
        skillData.level = "Beginner";
    }

    // Check if all questions in this skill are answered
    if (Object.keys(skillData.answers).length === questions.length) {
        skillData.isCompleted = true;
    }

    // Save to localStorage
    localStorage.setItem(STORAGE_KEYS.QUIZ, JSON.stringify(AppState.quizResults));

    // Re-render to show instant feedback & explanation
    renderQuizForSkill(skill);

    // Update tab bar checkmarks
    updateNavigationUI();
    const activeTab = document.querySelector(`.quiz-tab-btn.active`);
    if (activeTab && skillData.isCompleted) {
        activeTab.classList.add("tab-completed");
    }

    updateQuizSummaryBanner();
}

/**
 * Displays an overview banner when quizzes are answered
 */
function updateQuizSummaryBanner() {
    const banner = document.getElementById("quizSummaryBanner");
    const chipsBox = document.getElementById("quizScoreChips");
    if (!banner || !chipsBox) return;

    const quizSkills = getQuizSkillsForStudent();
    const completedSkills = quizSkills.filter(s => AppState.quizResults[s] && AppState.quizResults[s].isCompleted);

    if (completedSkills.length > 0) {
        banner.style.display = "block";
        chipsBox.innerHTML = completedSkills.map(skill => {
            const data = AppState.quizResults[skill];
            let levelColor = data.level === "Advanced" ? "#15803d" : (data.level === "Intermediate" ? "#b45309" : "#b91c1c");
            return `
                <div class="score-chip" style="border-left: 4px solid ${levelColor}">
                    <strong>${skill}:</strong> ${data.score}/${data.total} (${data.level})
                </div>
            `;
        }).join("");
    } else {
        banner.style.display = "none";
    }
}

/**
 * Submits the quiz assessment and moves directly to Skill Gap Analysis
 */
function submitQuizAndAnalyze() {
    const quizSkills = getQuizSkillsForStudent();
    const uncompleted = quizSkills.filter(s => !AppState.quizResults[s] || !AppState.quizResults[s].isCompleted);

    if (uncompleted.length > 0) {
        if (!confirm(`You have not finished all questions for: ${uncompleted.join(", ")}. Proceed with current answers?`)) {
            return;
        }
    }

    showToast("📊 Analyzing your skill gaps...");
    navigateTo("gap");
}

// ===================================================================
// 6. SKILL GAP ANALYSIS ENGINE
// ===================================================================

/**
 * Compares the student's quiz results and declared skills against career requirements
 * Categorizes each skill:
 * - Green: Strong (Score >= 80% / Advanced)
 * - Yellow: Weak (Score 40% - 79% / Intermediate)
 * - Red: Missing (Not known / unselected OR Beginner < 40% in quiz)
 */
function renderSkillGapAnalysis() {
    const profile = AppState.studentProfile;
    if (!profile) return;

    const career = CAREER_PROFILES[profile.careerGoal];
    if (!career) return;

    document.getElementById("gapCareerTitle").textContent = career.title;

    const strongSkills = [];
    const weakSkills = [];
    const missingSkills = [];

    // All skills expected for this career (Required + Good to have)
    const allCareerSkills = [...career.requiredSkills];

    // Evaluate each required career skill
    allCareerSkills.forEach(reqSkill => {
        // Did student study this?
        let studentSelected = profile.skills.includes(reqSkill);
        if (reqSkill === "HTML" || reqSkill === "CSS") {
            studentSelected = profile.skills.includes("HTML") || profile.skills.includes("CSS");
        }

        const quizKey = (reqSkill === "HTML" || reqSkill === "CSS") ? "HTML/CSS" : reqSkill;
        const quizData = AppState.quizResults[quizKey];

        if (!studentSelected) {
            // Student didn't even select this skill
            missingSkills.push({
                name: reqSkill,
                reason: "Not yet started",
                scoreText: "Not in Profile",
                level: "Missing"
            });
        } else if (!quizData || !quizData.isCompleted) {
            // Selected, but quiz not taken or finished
            weakSkills.push({
                name: reqSkill,
                reason: "Needs Quiz / Assessment",
                scoreText: "Needs Practice",
                level: "Intermediate"
            });
        } else {
            // Quiz taken! Check score
            if (quizData.level === "Advanced") {
                strongSkills.push({
                    name: reqSkill,
                    reason: `Quiz Score: ${quizData.score}/${quizData.total}`,
                    scoreText: "Advanced",
                    level: "Strong"
                });
            } else if (quizData.level === "Intermediate") {
                weakSkills.push({
                    name: reqSkill,
                    reason: `Quiz Score: ${quizData.score}/${quizData.total}`,
                    scoreText: "Intermediate",
                    level: "Weak"
                });
            } else {
                // Beginner level (<40%) in a required career skill counts as a Missing/Gap skill!
                missingSkills.push({
                    name: reqSkill,
                    reason: `Score: ${quizData.score}/${quizData.total} (Below 40%)`,
                    scoreText: "Beginner",
                    level: "Missing"
                });
            }
        }
    });

    // Also check other skills the student has that they mastered (as bonus strengths)
    profile.skills.forEach(s => {
        const quizKey = (s === "HTML" || s === "CSS") ? "HTML/CSS" : s;
        const qData = AppState.quizResults[quizKey];
        if (qData && qData.level === "Advanced" && !strongSkills.some(item => item.name === s)) {
            strongSkills.push({
                name: s,
                reason: `Bonus Strength (${qData.score}/${qData.total})`,
                scoreText: "Advanced",
                level: "Strong"
            });
        }
    });

    // Render Lists
    renderSkillList("listStrongSkills", strongSkills, "score-tag-green");
    renderSkillList("listWeakSkills", weakSkills, "score-tag-yellow");
    renderSkillList("listMissingSkills", missingSkills, "score-tag-red");

    document.getElementById("countStrong").textContent = `${strongSkills.length} Skills`;
    document.getElementById("countWeak").textContent = `${weakSkills.length} Skills`;
    document.getElementById("countMissing").textContent = `${missingSkills.length} Skills`;

    // Calculate Career Readiness Percentage:
    // Core formula: 
    // Each required skill contributes up to (100 / totalRequired)%
    // Strong = 100% of its share
    // Weak = 50% of its share
    // Missing = 0%
    const totalRequired = career.requiredSkills.length;
    let earnedPoints = 0;

    career.requiredSkills.forEach(reqSkill => {
        if (strongSkills.some(s => s.name === reqSkill)) {
            earnedPoints += 1.0;
        } else if (weakSkills.some(s => s.name === reqSkill)) {
            earnedPoints += 0.5;
        }
    });

    let readinessPct = Math.round((earnedPoints / totalRequired) * 100);
    // Keep it realistic between 15% and 100%
    if (readinessPct < 15 && strongSkills.length > 0) readinessPct = 25;
    if (readinessPct === 0) readinessPct = 10;

    // Animate Readiness score & progress bar
    animateReadinessScore(readinessPct);
}

/**
 * Helper to render individual skill chips inside Strong/Weak/Missing boxes
 */
function renderSkillList(containerId, list, badgeClass) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = `<p class="empty-state-text">None detected in this category.</p>`;
        return;
    }

    container.innerHTML = list.map(item => `
        <div class="gap-skill-item">
            <div>
                <span class="gap-skill-name">${item.name}</span>
                <div style="font-size: 0.76rem; color: #64748b;">${item.reason}</div>
            </div>
            <span class="gap-skill-score ${badgeClass}">${item.scoreText}</span>
        </div>
    `).join("");
}

/**
 * Animates the numerical gauge and progress bar
 */
function animateReadinessScore(targetPct) {
    const numEl = document.getElementById("readinessScoreVal");
    const barEl = document.getElementById("readinessBarFill");
    const badgeEl = document.getElementById("readinessStatusBadge");

    if (!numEl || !barEl) return;

    let current = 0;
    const interval = setInterval(() => {
        if (current >= targetPct) {
            clearInterval(interval);
            current = targetPct;
        } else {
            current += 2;
        }
        numEl.textContent = `${current}%`;
    }, 20);

    barEl.style.width = `${targetPct}%`;

    // Dynamic readiness badge message
    if (targetPct >= 80) {
        badgeEl.textContent = "🏆 Excellent Readiness! Interview Ready";
        badgeEl.style.background = "rgba(16, 185, 129, 0.3)";
    } else if (targetPct >= 50) {
        badgeEl.textContent = "⚡ Moderate Readiness! Close gaps in roadmap";
        badgeEl.style.background = "rgba(245, 158, 11, 0.3)";
    } else {
        badgeEl.textContent = "🌱 Fresher Stage! High potential to grow";
        badgeEl.style.background = "rgba(239, 68, 68, 0.3)";
    }
}

// ===================================================================
// 7. LEARNING ROADMAP GENERATOR
// ===================================================================

/**
 * Builds a phased learning roadmap tailored to the student's gaps & target career
 */
function renderRoadmap() {
    const profile = AppState.studentProfile;
    if (!profile) return;

    const career = CAREER_PROFILES[profile.careerGoal];
    if (!career) return;

    document.getElementById("roadmapCareerTitle").textContent = career.title;

    const timelineContainer = document.getElementById("roadmapTimeline");
    timelineContainer.innerHTML = "";

    // Identify which skills to include in roadmap:
    // Required skills that are either missing or weak, plus core career skills
    const roadmapSkillSet = new Set();

    // Always include core required skills
    career.requiredSkills.forEach(s => roadmapSkillSet.add(s));

    // Also include any other languages the student studied if they scored < 80%
    profile.skills.forEach(s => {
        const qKey = (s === "HTML" || s === "CSS") ? "HTML/CSS" : s;
        const q = AppState.quizResults[qKey];
        if (!q || q.level !== "Advanced") {
            roadmapSkillSet.add(s);
        }
    });

    const roadmapList = Array.from(roadmapSkillSet);

    // Group skills into Phases
    // Phase 1: Foundational Syntax & Web Basics (HTML, CSS, C, Python)
    // Phase 2: Logic, OOP & Databases (JavaScript, Java, C++, SQL)
    // Phase 3: Career Capstone & Advanced Deployment

    const phase1Skills = roadmapList.filter(s => ["HTML", "CSS", "C", "Python"].includes(s));
    const phase2Skills = roadmapList.filter(s => ["JavaScript", "SQL", "Java", "C++"].includes(s));

    let phaseCount = 1;

    // Render Phase 1
    if (phase1Skills.length > 0) {
        timelineContainer.appendChild(createPhaseCard(
            `Phase ${phaseCount}: Foundations & Syntax`,
            "Master essential programming constructs, memory basics, and front-end foundations.",
            phase1Skills
        ));
        phaseCount++;
    }

    // Render Phase 2
    if (phase2Skills.length > 0) {
        timelineContainer.appendChild(createPhaseCard(
            `Phase ${phaseCount}: Core Logic, OOP & Databases`,
            "Level up your problem-solving, database querying, and object-oriented modular code.",
            phase2Skills
        ));
        phaseCount++;
    }

    // Render Final Phase: Capstone & Career Placement
    timelineContainer.appendChild(createCapstonePhaseCard(
        `Phase ${phaseCount}: Industry Capstone & Interview Preparation`,
        career
    ));
}

/**
 * Creates an individual Phase Card containing modules, resources, and practice tasks
 */
function createPhaseCard(phaseTitle, phaseSummary, skillsInPhase) {
    const card = document.createElement("div");
    card.className = "roadmap-phase-card";

    let modulesHTML = "";

    skillsInPhase.forEach(skill => {
        const module = SKILL_ROADMAP_MODULES[skill];
        if (!module) return;

        const topicsListHTML = module.topics.map(t => `<li>${t}</li>`).join("");
        const resourcesHTML = module.resources.map(res => `
            <a href="${res.url}" target="_blank" rel="noopener noreferrer" class="resource-badge">
                <span>🔗</span>
                <span>${res.name} (${res.type})</span>
            </a>
        `).join("");

        modulesHTML += `
            <div style="margin-top: 18px; border-top: 1px dashed #e2e8f0; padding-top: 14px;">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px;">
                    <h4 style="font-size: 1.05rem; font-weight: 800; color: #1e1b4b;">${module.title}</h4>
                    <span class="phase-skill-tag">${skill} Module</span>
                </div>

                <div style="font-size: 0.85rem; font-weight: 700; color: #475569; margin-bottom: 4px;">Topics Covered:</div>
                <ul class="roadmap-topics-list">${topicsListHTML}</ul>

                <div class="resource-section">
                    <div class="resource-title">Curated Free Resources:</div>
                    <div class="resource-links-row">${resourcesHTML}</div>
                </div>

                <div class="practice-task-box">
                    <strong>🛠️ Small Practice Task:</strong>
                    <p>${module.task}</p>
                </div>
            </div>
        `;
    });

    card.innerHTML = `
        <div class="phase-header">
            <span class="phase-pill">${phaseTitle.split(":")[0]}</span>
            <span style="font-size: 0.82rem; color: #64748b;">Duration: 3 - 4 Weeks</span>
        </div>
        <h3>${phaseTitle}</h3>
        <p style="color: #475569; font-size: 0.95rem;">${phaseSummary}</p>
        ${modulesHTML}
    `;

    return card;
}

/**
 * Creates the Final Capstone & Interview Preparation Phase Card
 */
function createCapstonePhaseCard(phaseTitle, career) {
    const card = document.createElement("div");
    card.className = "roadmap-phase-card";

    card.innerHTML = `
        <div class="phase-header">
            <span class="phase-pill" style="background: #dcfce7; color: #15803d;">Final Milestone</span>
            <span style="font-size: 0.82rem; color: #64748b;">Duration: 4 Weeks</span>
        </div>
        <h3>${phaseTitle}</h3>
        <p style="color: #475569; font-size: 0.95rem;">
            Assemble all your skills to build a complete portfolio project, push your code to GitHub, and polish your tech resume.
        </p>

        <div style="margin-top: 16px;">
            <ul class="roadmap-topics-list">
                <li><strong>Git & GitHub:</strong> Version control, creating repositories, writing clear README.md files</li>
                <li><strong>Mock Technical Interviews:</strong> Explaining time complexity, debugging live code in front of interviewers</li>
                <li><strong>Portfolio Deployment:</strong> Publishing your live project on GitHub Pages, Vercel, or Netlify</li>
            </ul>

            <div class="resource-section">
                <div class="resource-title">Recommended Placement Guides:</div>
                <div class="resource-links-row">
                    <a href="https://www.freecodecamp.org/news/git-and-github-for-beginners/" target="_blank" rel="noopener noreferrer" class="resource-badge">
                        🔗 freeCodeCamp - Git & GitHub Crash Course
                    </a>
                    <a href="https://leetcode.com/explore/" target="_blank" rel="noopener noreferrer" class="resource-badge">
                        🔗 LeetCode - Beginner 75 Problems
                    </a>
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" class="resource-badge">
                        🔗 GitHub - Create Developer Profile
                    </a>
                </div>
            </div>

            <div class="practice-task-box" style="border-left-color: #10b981; background: #f0fdf4;">
                <strong style="color: #065f46;">🎯 Final Placement Task:</strong>
                <p style="color: #047857;">Build one of the 4-5 recommended beginner projects below and host it live online!</p>
            </div>
        </div>
    `;

    return card;
}

// ===================================================================
// 8. PROJECT SUGGESTIONS ENGINE
// ===================================================================

/**
 * Renders 4-5 curated beginner-friendly projects for the chosen career
 */
function renderProjectSuggestions() {
    const profile = AppState.studentProfile;
    if (!profile) return;

    const career = CAREER_PROFILES[profile.careerGoal];
    if (!career) return;

    const grid = document.getElementById("projectsGrid");
    grid.innerHTML = "";

    career.projects.forEach((proj, idx) => {
        const card = document.createElement("div");
        card.className = "project-card";

        const diffClass = proj.difficulty.toLowerCase() === "beginner" ? "diff-beginner" : "diff-intermediate";

        card.innerHTML = `
            <div>
                <div class="project-top">
                    <span style="font-weight: 700; color: #64748b; font-size: 0.85rem;">Project 0${idx + 1}</span>
                    <span class="diff-badge ${diffClass}">${proj.difficulty}</span>
                </div>
                <h3>${proj.title}</h3>
                <p class="project-desc">${proj.desc}</p>
            </div>
            
            <div class="project-tech-stack">
                <strong>Tech Stack:</strong> ${proj.tech}
            </div>
        `;

        grid.appendChild(card);
    });
}

// ===================================================================
// 9. PROGRESS TRACKER ENGINE (localStorage Persisted)
// ===================================================================

/**
 * Renders an interactive checklist of all topics generated in the roadmap
 */
function renderProgressTracker() {
    const profile = AppState.studentProfile;
    if (!profile) return;

    const career = CAREER_PROFILES[profile.careerGoal];
    if (!career) return;

    const wrapper = document.getElementById("trackerChecklistWrapper");
    wrapper.innerHTML = "";

    // Gather all syllabus topics from roadmap
    const topicsMap = {};

    career.requiredSkills.forEach(skill => {
        if (SKILL_ROADMAP_MODULES[skill]) {
            topicsMap[skill] = SKILL_ROADMAP_MODULES[skill].topics;
        }
    });

    // Also include any studied skills
    profile.skills.forEach(skill => {
        if (SKILL_ROADMAP_MODULES[skill] && !topicsMap[skill]) {
            topicsMap[skill] = SKILL_ROADMAP_MODULES[skill].topics;
        }
    });

    let totalTopics = 0;
    let completedTopics = 0;

    Object.keys(topicsMap).forEach(skillName => {
        const section = document.createElement("div");
        section.className = "tracker-section-block";

        const topics = topicsMap[skillName];
        let checklistHTML = "";

        topics.forEach(topic => {
            totalTopics++;
            const topicKey = `${skillName}_${topic.replace(/\s+/g, '_')}`;
            const isChecked = !!AppState.trackedProgress[topicKey];

            if (isChecked) completedTopics++;

            checklistHTML += `
                <label class="tracker-item-label ${isChecked ? "item-done" : ""}" id="lbl-${topicKey}">
                    <input 
                        type="checkbox" 
                        ${isChecked ? "checked" : ""} 
                        onchange="toggleTrackerTopic('${topicKey}', this.checked)"
                    >
                    <span class="tracker-item-text">${topic}</span>
                    <span style="font-size: 0.78rem; color: #94a3b8; font-weight: 600;">${skillName}</span>
                </label>
            `;
        });

        section.innerHTML = `
            <h3>${skillName} Syllabus Milestones</h3>
            <div class="checklist-items">${checklistHTML}</div>
        `;

        wrapper.appendChild(section);
    });

    // Update Tracker Header Stats
    updateTrackerStats(completedTopics, totalTopics);
}

/**
 * Handles toggling a topic checkbox in the progress tracker
 */
function toggleTrackerTopic(topicKey, isChecked) {
    AppState.trackedProgress[topicKey] = isChecked;
    localStorage.setItem(STORAGE_KEYS.TRACKER, JSON.stringify(AppState.trackedProgress));

    // Update visually
    const label = document.getElementById(`lbl-${topicKey}`);
    if (label) {
        if (isChecked) {
            label.classList.add("item-done");
        } else {
            label.classList.remove("item-done");
        }
    }

    // Recalculate stats
    const allCheckboxes = document.querySelectorAll('.tracker-item-label input[type="checkbox"]');
    const checkedCount = document.querySelectorAll('.tracker-item-label input[type="checkbox"]:checked').length;
    updateTrackerStats(checkedCount, allCheckboxes.length);

    if (isChecked) {
        showToast("Topic marked as completed! 🎯");
    }
}

/**
 * Updates the numbers and progress bar in the Tracker view
 */
function updateTrackerStats(completed, total) {
    const completedEl = document.getElementById("trackerCompletedCount");
    const totalEl = document.getElementById("trackerTotalCount");
    const pctEl = document.getElementById("trackerPercentVal");
    const barEl = document.getElementById("trackerBarFill");

    if (completedEl) completedEl.textContent = completed;
    if (totalEl) totalEl.textContent = total;

    const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
    if (pctEl) pctEl.textContent = `${pct}%`;
    if (barEl) barEl.style.width = `${pct}%`;
}

/**
 * Resets only tracker checkboxes
 */
function resetTrackerProgress() {
    if (confirm("Reset all topic checkboxes to 0%?")) {
        AppState.trackedProgress = {};
        localStorage.removeItem(STORAGE_KEYS.TRACKER);
        renderProgressTracker();
        showToast("Tracker reset to 0%");
    }
}

// ===================================================================
// 10. DEMO DATA, RESET & EXPORT UTILITIES
// ===================================================================

/**
 * Preloads sample student data for viva, testing, or instant presentation
 */
function loadDemoData() {
    const demoProfile = {
        name: "Aakash Verma",
        qualification: "1st Year B.Tech / B.E.",
        skills: ["C", "Python", "HTML", "CSS"],
        interests: ["Web Development", "AI/ML"],
        careerGoal: "Web Developer",
        submittedAt: new Date().toISOString()
    };

    AppState.studentProfile = demoProfile;
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(demoProfile));

    // Seed sample quiz results
    AppState.quizResults = {
        "C": {
            score: 4,
            total: 5,
            level: "Advanced",
            answers: { c1: 1, c2: 2, c3: 1, c4: 2, c5: 0 },
            isCompleted: true
        },
        "Python": {
            score: 3,
            total: 5,
            level: "Intermediate",
            answers: { py1: 1, py2: 2, py3: 2, py4: 1, py5: 0 },
            isCompleted: true
        },
        "HTML/CSS": {
            score: 5,
            total: 5,
            level: "Advanced",
            answers: { hc1: 2, hc2: 1, hc3: 0, hc4: 2, hc5: 1 },
            isCompleted: true
        }
    };
    localStorage.setItem(STORAGE_KEYS.QUIZ, JSON.stringify(AppState.quizResults));

    // Seed sample progress tracker
    AppState.trackedProgress = {
        "HTML_HTML_Boilerplate_&_Tags": true,
        "HTML_Semantic_Tags_(<header>,_<nav>,_<main>,_<section>)": true,
        "CSS_CSS_Box_Model_&_Specificity": true
    };
    localStorage.setItem(STORAGE_KEYS.TRACKER, JSON.stringify(AppState.trackedProgress));

    populateFormFromProfile(demoProfile);
    updateUserHeaderPill(demoProfile.name);
    showToast("🎉 Demo profile loaded! Taking you to guidance...");
    navigateTo("guidance");
}

/**
 * Completely clears all localStorage and returns to fresh state
 */
function resetAllData() {
    if (confirm("Are you sure you want to reset your profile and all quiz data?")) {
        localStorage.clear();
        AppState.studentProfile = null;
        AppState.quizResults = {};
        AppState.trackedProgress = {};
        AppState.activeQuizSkill = null;

        const form = document.getElementById("studentProfileForm");
        if (form) form.reset();

        updateUserHeaderPill(null);
        showToast("🧹 All data cleared!");
        navigateTo("home");
    }
}

/**
 * Exports student profile, quiz assessment, and progress as a JSON file
 */
function exportStudentReport() {
    const reportData = {
        title: "CareerCraft AI - Student Career Assessment Report",
        generatedAt: new Date().toLocaleString(),
        student: AppState.studentProfile,
        quizScores: AppState.quizResults,
        trackerChecklist: AppState.trackedProgress
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(reportData, null, 2));
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `CareerCraft_${(AppState.studentProfile?.name || "Student").replace(/\s+/g, '_')}_Report.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    showToast("📥 Report downloaded successfully!");
}

/**
 * Toast Notification Utility
 */
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3200);
}

/**
 * HTML Sanitizer Helper
 */
function escapeHtml(text) {
    if (!text) return "";
    return String(text)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

/**
 * General setup for any extra UI listeners
 */
function setupEventListeners() {
    // Keyboard shortcut to close or go back if needed
}
