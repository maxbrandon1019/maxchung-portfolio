# Max — Information Systems & Data Studio

A modern digital studio portfolio and interactive systems laboratory for **Max**, an Information Systems undergraduate at **Universiti Tunku Abdul Rahman (UTAR)** (Degree CGPA **3.39 / 4.00**, Foundation in Arts CGPA **3.51 / 4.00**, and **UTAR USSDC Platinum Award** recipient with 210 points achieved). Core competencies span **Data Analytics, Business Intelligence, Machine Learning & Explainable AI (SHAP/DiCE), Enterprise Architecture (ERP), Desktop AI Engineering, and Software Development**.

Engineered with a **distinct modern tech studio aesthetic** featuring **dual White (Light) and Black (Dark) theme support**, live client-side simulators, real-time Canvas telemetry, an interactive developer CLI terminal, and an Academic Dossier modal.

---

## 🌓 Dual Theme Engine (White & Black Themes)

The website features an instant, seamless theme toggle between:
- **Black Theme (Dark Mode):** Deep obsidian noir (`#090A0F`), dark slate cards (`#10121A`), subtle luminous borders, and glowing telemetry accents.
- **White Theme (Light Mode):** Warm gallery paper white (`#F8F7F4`), crisp white cards (`#FFFFFF`), light border architecture (`#E4E4E7`), and high-contrast charcoal text.
- **Theme Persistence:** Stores user choice in `localStorage` and respects system preferences (`prefers-color-scheme`).
- **Terminal Control:** Type `theme` in the embedded CLI terminal or click the theme toggle button in the header at any time!

---

## 🔬 Interactive Features & Simulation Lab Bench

1. **FYP Loan Eligibility & SHAP Explainability Engine (Tab 01):**
   - Interactive sliders: *Monthly Gross Income (RM)*, *Requested Loan Principal (RM)*, *Credit Bureau Score (CCR)*, and *Debt-to-Income (DTI %)*.
   - Real-time logistic decision function computing approval probabilities and updating an animated SVG circular gauge.
   - Live SHAP value horizontal bar chart visualizing positive contributions (Emerald) vs. risk penalties (Rose).
   - DiCE counterfactual recourse advice dynamically updating based on parameter thresholds.

2. **Talentbank Data Stream & Cleansing Simulator (Tab 02):**
   - Continuous 2D Canvas stream chart adapting automatically to current Light or Dark theme colors.
   - Plots incoming survey records, cleaned records, and filtered anomalies in real time at 60 FPS.
   - Interactive intake rate slider (records/sec) and ACID cleanse strictness mode selector.
   - Real-time telemetry readouts for total records processed, data quality index (%), anomalies pruned, and latency.

3. **ChungChungCinema Interactive Seat Matrix (Tab 03):**
   - Clickable 6×8 cinema seat grid replicating the C# UWP event-driven desktop reservation system.
   - Live seat selection state array updating real-time seat lists, ticket calculations (RM 18.00 per seat), and interactive reservation confirmation.

4. **RAG Candidate-Job Fit 5-D Radar Analyzer & Entity Extractor (Tab 04):**
   - Interactive 5-D Competency Radar matrix benchmarked against target job requisitions (*Data & BI Analyst*, *Full-Stack Engineer*, *Enterprise Systems & ERP*).
   - Dynamic dimension weight sliders allowing recruiters to adjust hiring priority distributions and watch the Hybrid Match Index (%) recalculate in real time.
   - Interactive vertex hover tooltips displaying candidate scores, benchmark requirements, gap analysis, and keyword signals.
   - Stage 02 document tokenizer and JSON normalizer previewing structured resume payloads.

5. **Strategic Value Proposition ("What I Bring to Your Team"):**
   - 4-pillar executive overview bridging Domain Translation (ERP & Systems), Autonomous Execution (8 shipped builds), Empirical Data Rigor (Talentbank data cleaning + Calibrated XGBoost), and Verified Leadership (UTAR USSDC Platinum Award 210 pts).

6. **Autonomous Developer CLI Terminal:**
   - Embedded interactive command line with quick command pills (`help`, `fetch`, `about`, `value`, `cgpa`, `awards`, `projects`, `skills`, `internship`, `sim`, `theme`, `contact`, `clear`).
   - Supports keyboard input with formatted output, Neofetch telemetry (`fetch`), and real-time navigation.

7. **Academic Dossier (CV Modal):**
   - Full-screen academic transcript and curriculum vitae modal.
   - Instant actions: *Copy Plaintext CV*, *Print / Save as PDF*, and *Download PDF*.

---

## 📦 Showcase of 8 Deployed Systems & Projects

1. **Loan Eligibility Prediction and Recommendation System (Final Year Project)**
   - *Subtitle:* Smart-Lender: Explainable Loan Eligibility Prediction
   - *Stack:* Laravel 12, FastAPI, Calibrated XGBoost v2.0, SHAP, DiCE, MySQL.
   - *Benchmark:* ROC-AUC: 0.9518 · PR-AUC: 0.8509 · Accuracy: 90.85% · Default Recall: 84.27% (Test N = 8,797).
   - *Focus:* Explainable AI, feature importances, counterfactual recourse, and human-in-the-loop (HITL) review.
2. **Personal Portfolio & Interactive Systems Lab (Web & Systems Engineering)**
   - *Stack:* Vanilla HTML5, CSS3 (Design Tokens), JavaScript (ES6+), Canvas 2D, GitHub Pages.
   - *Focus:* 0-dependency architecture, dual White/Black themes, sub-50ms TTFB, 100/100 Lighthouse score.
3. **Max ERP — Cloud Enterprise Platform (Practical Enterprise Tool)**
   - *Stack:* React 18, TypeScript, TailwindCSS, Firebase Firestore, Bun, AI Copilot.
   - *Repository:* [github.com/maxbrandon1019/Max-ERP](https://github.com/maxbrandon1019/Max-ERP)
   - *Focus:* Procurement spend curves, factory production telemetry, activity heatmaps, and autonomous AI copilot.
4. **Katie Local AI Pet: Always-On-Top Desktop Companion (Practical AI Tool)**
   - *Stack:* Electron 44, Node.js (v22+), Local Ollama Streaming API, Custom Pixel SVG Sprites, Web Audio API.
   - *Focus:* 160×150 transparent frameless window, painted-sprite pass-through hitboxes, local code backpack reviewer, habit coach, and 100% offline privacy.
5. **RAG AI-Powered Resume Filter & Candidate Intelligence (Practical AI Tool)**
   - *Stack:* Python 3.10+, PyMuPDF (fitz), Streamlit, BM25 Okapi + Dense Hybrid Retrieval, SVG Radar Analytics, Docker.
   - *Repository:* [github.com/maxbrandon1019/max-AI-resume-filter](https://github.com/maxbrandon1019/max-AI-resume-filter)
   - *Focus:* Multi-column layout-aware parsing, NFKC normalization, 5-D radar fit analytics, head-to-head candidate matrices, and 1-click PII anonymization.
6. **Personal Finance Tracker & Cashflow Intelligence (Practical Web Application)**
   - *Stack:* Laravel 11, PHP 8.2, MySQL Database, Eloquent ORM, TailwindCSS, Vite.
   - *Repository:* [github.com/maxbrandon1019/Personal-Finance-Tracker-Web-App](https://github.com/maxbrandon1019/Personal-Finance-Tracker-Web-App)
   - *Focus:* Categorical spending caps, real-time cashflow surplus analytics, and savings goal milestones.
7. **Techzone E-Commerce Storefront & Cart Engine (Coursework Project // FEWD)**
   - *Stack:* HTML5, CSS3, Bootstrap 5.3, JavaScript ES6+, LocalStorage API.
   - *Repository:* [github.com/maxbrandon1019/techzone-fewd](https://github.com/maxbrandon1019/techzone-fewd)
   - *Focus:* Responsive hardware catalog, client-side quantity management, promo voucher discount verification (`TECH10`), and multi-step checkout.
8. **ChungChungCinema Movie Booking System (Coursework Project // RAD)**
   - *Stack:* C#, UWP (Universal Windows Platform), XAML.
   - *Repository:* [github.com/maxbrandon1019/ChungChungCinema-App](https://github.com/maxbrandon1019/ChungChungCinema-App)
   - *Focus:* Desktop client engineering, dynamic seat availability state matrix, F&B concessions, and billing calculations.

---

## ✏️ Configuration & Web3Forms Setup

1. **Web3Forms Setup (Direct Email Dispatch):**
   - Head over to [web3forms.com](https://web3forms.com/) and enter your email `maxbrandon031@gmail.com` to generate your free Access Key.
   - Open `index.html` and replace `value="YOUR_ACCESS_KEY_HERE"` on line ~1761 with your access key.
   - While unconfigured, the form automatically falls back to your default desktop email client via `mailto:maxbrandon031@gmail.com`.
2. **Terminal Quick Fetch:**
   - Type `fetch` in the embedded bash terminal CLI to display a Neofetch-style system dossier with academic records (CGPA 3.39), specialization focus, and engineering stack.
3. **Inspect System Spec Modals:**
   - Click `Inspect Spec ⚙` on any of the 8 project cards to launch an in-depth engineering case study breakdown (Problem Statement, Architecture & Data Pipeline, Key Decisions, Empirical Benchmarks, and Production Code Signatures).

---

## 🚀 GitHub Pages Deployment

The website runs entirely on vanilla client-side technologies — **no npm builds, no API keys, no server dependencies**:
1. Commit and push your code to your GitHub repository:
   ```bash
   git add .
   git commit -m "Deploy studio portfolio with dual themes"
   git push origin main
   ```
2. On GitHub, navigate to **Settings** > **Pages**.
3. Under **Branch**, select `main` and `/ (root)`, then click **Save**.
4. The site will be live immediately at:
   `https://<your-username>.github.io/max-portfolio/`
