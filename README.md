# 🎯 Crackit: Mock karo, Crack karo.

> **AI-powered mock interviews and ATS resume auditor for BTech placements.**

Crackit is a modern, futuristic, and highly interactive placement preparation web console designed specifically for engineering students. It helps BTech candidates audit their resumes, target skill gaps for ATS systems, and practice real-world technical mock interviews with speech-synthesized AI feedback.

Designed with a high-contrast, glassmorphic **Polar Slate** theme, Crackit delivers a responsive developer-HUD dashboard experience.

---

## 🌟 Key Features

### 1. 📊 Adaptive Preparation Matrix
* Launch mock interviews and technical drills tailored specifically to your engineering branch (CSE, IT, ECE, EEE, Mechanical, Civil, AI & Data Science) and target job roles.
* Interactive setup controls for difficulty parameters (Beginner, Intermediate, Hard/FAANG) and interview length.

### 2. 📄 ATS Resume Auditor & Scanner
* Drag-and-drop PDF resume extractor and parser.
* Instant ATS percentage score calculation and technical keywords matching.
* Pinpoints missing skill-gaps and provides actionable recommendations for placement preparation.

### 3. 🎙️ Live AI Interview Room
* Simulated candidate webcam HUD layout with visual scanning laser sweeps.
* **Dual Input Modes:** 
  * **Voice Speech Mode:** Speaks questions out loud and records voice answers using web Speech Recognition (STT).
  * **Keyboard Text Mode:** Type answers directly inside an interactive candidate console terminal.
* Real-time automated grading scores (1-100) and instant technical feedback breakdowns for every answer.

### 4. 📈 Official Performance Appraisal Report
* Detailed overall grade indicators and competency metric charts.
* Highlight lists of demonstrated strengths and growth areas.
* Full replay logs of candidate responses with AI instructor feedback.

### 5. 📖 Interactive Guide & Placement Playbook
* Built-in "How to Use" handbook with step-by-step feature walkthroughs.
* STAR Framework strategy, technical communication playbooks, and placement interview FAQs.
* 100% responsive design with mobile drawer navigation optimized for smartphones, tablets, and desktop displays.

---

## 📸 Interface Preview

### 1. Dashboard View
![Dashboard](./screenshots/dashboard.png)

### 2. Resume Scanner & ATS Auditor
![Resume Scanner](./screenshots/resume_scanner.png)

### 3. Mock Interview Configuration Setup
![Mock Interview Setup](./screenshots/mock_setup.png)

### 4. Historical Logs & Reports Archives
![Reports Archives](./screenshots/past_reports.png)

---

## 🛠️ Technology Stack

* **Core Framework:** React 18, Vite
* **Styling System:** Custom Vanilla CSS (Polar Slate glassmorphism, floating shadows, glowing badges)
* **Icons:** Lucide React
* **Client-Side Storage:** LocalStorage & IndexedDB (offline database logs)
* **Third-Party APIs:** 
  * Google Identity Services (GIS) OAuth 2.0 (Direct Integration)
  * Google Gemini API (Optional, for advanced live AI answer grading)
  * Canvas Confetti (Celebration alerts)

---

## 📦 Installation & Local Setup

### 1. Prerequisites
Make sure you have Node.js (version 16 or higher) installed.

### 2. Clone and Install Dependencies
```bash
git clone https://github.com/Kaushal1905/Intervio.git
cd Intervio
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to access the app locally.

### 4. Production Build
To test the production build and minification:
```bash
npm run build
npm run preview
```

---

## ⚙️ Configuration

* **Gemini API Key:** Enter your Google Gemini key in the top-right Settings modal to enable advanced, dynamic evaluation models.
* **Voice Customization:** Customize AI voice pitch, reading speeds, and speech auto-play inside Settings.
