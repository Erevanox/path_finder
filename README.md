# 🚀 CareerCraft AI - AI-Powered Career Development Platform
https://github.com/user-attachments/assets/99a9dfe7-b05f-42c5-8f3c-30bff985a5cf
> A beginner-friendly, clean, and modern web application built using **pure HTML, CSS, and JavaScript** (No backend, no database). Designed specifically for first-year engineering students exploring tech careers!

---

## 📁 Project Structure (Simple & Modular)

The entire project is organized into just **4 core files**, making it very easy to understand, modify, and present:

```
career-ai-platform/
│
├── index.html       # Semantic HTML5 markup containing all 8 page views & step indicator
├── style.css        # Clean, modern, colourful, and responsive styling (Mobile-friendly)
├── data.js          # Knowledge base: Quizzes (5 MCQs per skill), Career roles, Roadmaps
├── app.js           # Interactive logic: State management, quiz scoring, gap analysis, localStorage
└── README.md        # Beginner project guide & viva explanation cheat sheet
```

---

## 🌟 Features Implemented

1. **Home Page**:
   - Eye-catching hero section, feature cards, "Get Started" button, and a 1-click **"Load Sample Student Demo"** button for instant testing or presentations.
2. **Student Details Form**:
   - Student name, qualification dropdown, skills known (C, C++, Java, Python, JavaScript, HTML, CSS, SQL), interests, and target career goal.
3. **Career Guidance**:
   - Personalized career advice based on the student's background, core mandatory skills vs bonus skills, and alternative matching career paths.
4. **Skill Assessment Quiz**:
   - 5 multiple-choice questions for each language the student knows (C, C++, Java, Python, JavaScript, HTML/CSS, SQL).
   - Real-time feedback with color changes and educational explanations for every answer.
   - Categorizes student level as **Beginner (<40%)**, **Intermediate (40%-79%)**, or **Advanced (≥80%)**.
5. **Skill Gap Analysis**:
   - Compares the student's quiz mastery against target industry expectations.
   - **Strong Skills (Green)**: Score ≥ 80% (Advanced).
   - **Weak Skills (Yellow)**: Score 40%-79% (Intermediate).
   - **Missing Skills (Red)**: Required skills unselected or scoring < 40% (Beginner).
   - Displays an animated **Career Readiness Score** (%) and progress bar.
6. **Learning Roadmap**:
   - Phase-by-phase learning plan (Phase 1: Foundations, Phase 2: Core Logic & DB, Phase 3: Placement Capstone).
   - Direct links to free, high-quality learning resources (**YouTube, freeCodeCamp, W3Schools**).
   - Hands-on mini practice tasks for each skill.
7. **Project Suggestions**:
   - 4 to 5 beginner-friendly project ideas tailored to the student's chosen career with difficulty badges and tech stacks.
8. **Interactive Progress Tracker**:
   - Interactive checkboxes for each roadmap topic.
   - Dynamically calculates completed topics, total syllabus items, and completion %.
   - **Saves progress in browser `localStorage`** (persists even if you refresh or close the browser).
   - Export feature to download the full career assessment report as a JSON file.

---

## 💻 How to Run the Website

You don't need any server, terminal, or database setup!

1. Open your file explorer and navigate to:
   `career-ai-platform/`
2. Simply **double-click** `index.html` (or right-click -> "Open with Google Chrome" / "Microsoft Edge").
3. That's it! The website runs instantly in your browser.

---

## 🎓 Viva / Exam Q&A Guide (How to Explain It Easily)

When your professor or evaluator asks questions about this project, here are clear, simple answers you can give:

### Q1: Why did you not use a backend server (Node.js/Python) or database (MySQL/MongoDB)?
> **Answer**: *"For a student-facing client-side assessment tool, a backend server adds unnecessary complexity, hosting costs, and network latency. By using modern HTML5 `localStorage`, all student profiles, quiz scores, and roadmap checkmarks are saved instantly and securely directly inside the user's browser without requiring server hosting."*

### Q2: How does the Single Page Application (SPA) navigation work?
> **Answer**: *"All pages are structured as `<section>` elements with IDs like `view-home`, `view-form`, etc., inside `index.html`. In `app.js`, our `navigateTo(stepId)` function simply hides inactive sections and adds an `.active` class to the target section using CSS `display: block` and a smooth slide animation. The step indicator at the top updates automatically."*

### Q3: How is the Skill Gap Analysis calculated?
> **Answer**: *"In `CAREER_PROFILES` inside `data.js`, each career role lists mandatory required skills (e.g., Web Developer requires HTML, CSS, JavaScript, and SQL). When the student takes the quiz:
> - If they score **80% or more**, the skill is marked **Strong (Green)**.
> - If they score **40% to 79%**, it is marked **Weak (Yellow)**.
> - If they did not study it or scored **below 40%**, it is marked **Missing (Red)**.
> 
> The **Career Readiness Percentage** is calculated as:
> `(Earned Skill Points / Total Required Career Skills) * 100`, where strong skills give full weight (1.0) and weak skills give partial weight (0.5)."*

### Q4: How is data saved across page refreshes?
> **Answer**: *"We use the standard Web Storage API (`window.localStorage`). We convert JavaScript objects into string format using `JSON.stringify()` to save them, and parse them back using `JSON.parse()` when the page loads."*
