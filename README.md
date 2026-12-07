# AI-Powered Gamified Learning Platform for Rural Education with Multilingual Support and Offline Accessibility Using Hybrid AI and Adaptive Knowledge Tracing

[![License: MIT](https://img.shields.io/badge/License-MIT-purple.svg)](https://opensource.org/licenses/MIT)
[![Python 3.13+](https://img.shields.io/badge/Python-3.13%2B-blue.svg)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/Backend-FastAPI-009688.svg)](https://fastapi.tiangolo.com/)
[![React 19](https://img.shields.io/badge/Frontend-React%2019%20%2B%20TypeScript-61DAFB.svg)](https://react.dev/)
[![PyTorch](https://img.shields.io/badge/AI-PyTorch%20%7C%20DKT%20%7C%20XGBoost-EE4C2C.svg)](https://pytorch.org/)
[![PWA](https://img.shields.io/badge/PWA-100%25%20Offline%20First-orange.svg)](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)

---

## 📖 Project Background

Based on the reference research paper:
> **"Gamified Learning Platform for Rural Education"**  
> *International Journal for Research in Applied Science & Engineering Technology (IJRASET)*, Volume 14, Issue III, March 2026.  
> Authors: Raskar Tejashri Sandip, Tambade Shreya Ravindra, Tambade Omkar Sunil, Palaskar Sakshi Narayan, Khandekar Poonam *(Samarth Polytechnic, Belhe, Pune)*.

While the original reference paper described a baseline **"Play2Learn"** prototype using React, TypeScript, Tailwind CSS, Supabase, and Google Gemini API, this project delivers an **advanced, technically improved engineering system** incorporating:
- **Hybrid Machine Learning & Deep Learning** (Logistic Regression, Random Forest, XGBoost, Corbett-Anderson Bayesian Knowledge Tracing, Deep Knowledge Tracing with PyTorch LSTM, and Self-Attentive Knowledge Tracing).
- **Adaptive Learning Recommendation Engine** that routes students dynamically to Beginner (remedial), Intermediate (reinforcement), or Advanced (mastery challenge) materials.
- **RAG-Powered AI Socratic Tutor** grounded on verified rural curriculum textbook chunks with real-world village analogies (e.g., farming measurements, irrigation, village trade).
- **Multilingual Support** across 5 Indian languages (**Kannada, English, Hindi, Tamil, Telugu**) adhering to AI4Bharat terminology preservation principles.
- **Offline-First Progressive Web App (PWA)** with Service Worker and IndexedDB local caching, offline quiz taking, and conflict-free chronological sync.
- **Teacher Classroom Analytics Dashboard** with cohort mastery heatmaps, weak-topic early alert warnings, and downloadable CSV reports.

---

## 🏛️ System Architecture

The platform follows a modular five-layer architecture:

```
+-----------------------------------------------------------------------------------+
|                        1. PRESENTATION LAYER (CLIENT UI)                          |
|         React 19 | TypeScript | Tailwind CSS | Lucide Icons | Responsive          |
|   13 Pages: Landing, Auth, Dashboard, Worlds, Quiz, AI Tutor, Adaptive, Teacher   |
+-----------------------------------------------------------------------------------+
                                   │                      ▲
                     Offline-First │                      │ Background Sync
                                   ▼                      │
+-----------------------------------------------------------------------------------+
|                     5. OFFLINE & PWA CLIENT LAYER (INDEXEDDB)                     |
|     Service Worker Caching | IndexedDB Storage | Local Offline Quiz Engine        |
|             Cryptographic UUID Deduplication | Batch Sync Handler                 |
+-----------------------------------------------------------------------------------+
                                   │                      ▲
                                   │ REST JSON Calls      │
                                   ▼                      │
+-----------------------------------------------------------------------------------+
|                        2. APPLICATION & BACKEND LAYER                             |
|          Python FastAPI | CORS Middleware | PBKDF2 Password Encryption            |
|       Routers: Auth, Curriculum, Quiz, Recommendations, Tutor, Sync, Teacher      |
+-----------------------------------------------------------------------------------+
                                   │                      ▲
                                   ▼                      │
+-----------------------------------------------------------------------------------+
|                  3. AI / ML & KNOWLEDGE TRACING ENGINE LAYER                      |
|  - Logistic Regression (Baseline)       - Random Forest Classifier                |
|  - XGBoost Performance Predictor         - Bayesian Knowledge Tracing (BKT)        |
|  - Deep Knowledge Tracing (DKT LSTM)     - Self-Attentive Knowledge Tracing (SAKT) |
|  - Hybrid Adaptive Recommendation Engine - RAG Socratic Educational Engine        |
+-----------------------------------------------------------------------------------+
                                   │                      ▲
                                   ▼                      │
+-----------------------------------------------------------------------------------+
|                        4. MULTILINGUAL & NLP LAYER                                |
|  Kannada (kn) | English (en) | Hindi (hi) | Tamil (ta) | Telugu (te)              |
|  AI4Bharat Terminology Preservation Dictionary | Teacher-Validated Translations   |
+-----------------------------------------------------------------------------------+
                                   │                      ▲
                                   ▼                      │
+-----------------------------------------------------------------------------------+
|                       DATA PERSISTENCE LAYER                                      |
|       SQLite (Zero-Config Rapid Dev) / PostgreSQL / Supabase Schema               |
|  15 Tables: users, student_profiles, subjects, lessons, questions, quiz_attempts  |
|      knowledge_mastery, learning_recommendations, achievements, offline_sync_log  |
+-----------------------------------------------------------------------------------+
```

---

## 📂 Repository Folder Structure

```
gamified/
├── backend/
│   ├── app/
│   │   ├── main.py                  # FastAPI application entry point
│   │   ├── database.py              # SQLite & PostgreSQL connection & auto-seeder
│   │   ├── routers/
│   │   │   ├── auth.py              # User authentication, registration & language
│   │   │   ├── curriculum.py        # Subjects, lessons, questions & offline package
│   │   │   ├── quiz.py              # Quiz attempt processor & DKT update trigger
│   │   │   ├── recommendations.py   # Adaptive learning path endpoint
│   │   │   ├── tutor.py             # Socratic RAG AI Tutor chat
│   │   │   ├── sync.py              # Offline PWA batch synchronization
│   │   │   ├── teacher.py           # Cohort analytics & CSV export
│   │   │   └── gamification.py      # Leaderboard, badges & XP logs
│   │   └── services/
│   │       ├── kt_service.py        # DKT (LSTM) & BKT inference engine
│   │       ├── recommendation_service.py # Adaptive recommendation logic
│   │       ├── rag_tutor_service.py # RAG vector retriever & Socratic generator
│   │       ├── multilingual_service.py   # IndicTrans2 glossary & localization
│   │       ├── gamification_service.py   # XP formulas, leveling & streaks
│   │       └── sync_service.py      # Conflict-free sync replayer
│   └── data/
│       ├── rural_edu.db             # Auto-initialized SQLite database
│       ├── curriculum_knowledge_base.json # Verified textbook chapters for RAG
│       ├── curriculum_questions.json      # 50+ localized curriculum questions
│       └── terminology_glossary.json      # Preserved STEM terminology dictionary
├── ml_pipeline/
│   ├── prepare_datasets.py          # Preprocessing & chronological splitting (70/15/15)
│   ├── train_models.py              # PyTorch DKT/SAKT & Scikit-learn/XGBoost training
│   ├── datasets/                    # ASSISTments, OULAD & rural interactions CSVs
│   ├── models/                      # Saved weights (.pt, .json, .pkl)
│   └── evaluation/                  # Generated comparison plots & metrics.json
├── database/
│   ├── schema.sql                   # Relational DDL with indexes and constraints
│   └── seed.sql                     # Seed data: subjects, demo students, teachers
├── frontend/
│   ├── public/
│   │   ├── manifest.json            # PWA manifest
│   │   └── sw.js                    # PWA Service Worker for offline asset caching
│   ├── src/
│   │   ├── App.tsx                  # Main router connecting all 13 pages
│   │   ├── index.css                # Tailwind CSS v4 styling & dark game themes
│   │   ├── components/
│   │   │   └── Navbar.tsx           # Navigation header with offline & language controls
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx      # Landing page & research comparison
│   │   │   ├── StudentRegistrationPage.tsx # Avatar & grade registration
│   │   │   ├── LoginPage.tsx        # 1-click demo login portal
│   │   │   ├── StudentDashboard.tsx # Play2Learn world map & XP progression
│   │   │   ├── SubjectSelectionPage.tsx    # Math, English, Science, Life Skills
│   │   │   ├── InteractiveQuizPage.tsx     # Timed quiz with Socratic hints
│   │   │   ├── AITutorChatPage.tsx  # Socratic AI Tutor with rural analogies
│   │   │   ├── PersonalizedLearningPage.tsx # Adaptive DKT recommendations
│   │   │   ├── GamificationPage.tsx # Badges shelf & rural peer leaderboard
│   │   │   ├── StudentProgressDashboard.tsx # DKT mastery breakdown & logs
│   │   │   ├── TeacherDashboard.tsx # Cohort mastery heatmap & CSV report
│   │   │   ├── LanguageSelectionPage.tsx   # 5 Indic language switcher
│   │   │   └── OfflineLearningPage.tsx     # PWA IndexedDB sync manager
│   │   └── services/
│   │       ├── api.ts               # REST API client with offline fallback
│   │       └── offlineStorage.ts    # IndexedDB offline store & sync engine
├── docs/
│   ├── architecture_and_methodology.md # Mermaid architecture, flowcharts & UML
│   └── testing_and_validation_report.md# Quantitative benchmark evaluation report
└── README.md
```

---

## 📊 Model Evaluation Results

Evaluated on a blind chronological student test partition (**2,380 interactions**):

| Model Architecture | Model Category | Accuracy | Precision | Recall | F1-Score | ROC-AUC | RMSE |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Logistic Regression** | Linear Baseline | 0.6559 | 0.6698 | 0.9398 | 0.7822 | 0.7336 | 0.4721 |
| **Random Forest** | Bagging Ensemble | 0.6534 | 0.6680 | 0.9379 | 0.7802 | 0.7241 | 0.4735 |
| **XGBoost Classifier** | Gradient Boosted Trees | 0.6538 | 0.6684 | 0.9379 | 0.7805 | 0.7263 | 0.4731 |
| **Bayesian Knowledge Tracing (BKT)** | Hidden Markov Model | 0.5408 | 0.6083 | 0.5723 | 0.5897 | 0.5947 | 0.5280 |
| **Deep Knowledge Tracing (DKT LSTM)**| Recurrent Neural Net | 0.6122 | 0.6272 | 0.9325 | 0.7500 | 0.6282 | 0.4851 |
| **Self-Attentive Knowledge Tracing (SAKT)**| Multi-Head Transformer | 0.6193 | 0.6247 | 0.9608 | 0.7571 | 0.6195 | 0.4842 |

- **Adaptive Recommendation Precision@3:** **0.9495 (94.95%)**
- **Adaptive Recommendation Recall@3:** **0.6440 (64.40%)**

---

## 🚀 Installation & Execution Instructions

### Prerequisites
- **Python 3.10+** (with `torch`, `xgboost`, `scikit-learn`, `fastapi`, `uvicorn`, `pandas`, `numpy`, `matplotlib`)
- **Node.js v18+** & **npm**

### Step 1: Run Machine Learning Preprocessing & Training
```powershell
# 1. Generate & preprocess benchmark datasets
python gamified\ml_pipeline\prepare_datasets.py

# 2. Train all 6 models and generate evaluation plots
python gamified\ml_pipeline\train_models.py
```

### Step 2: Run the Unified Platform
The backend serves both the REST API and the production-built React PWA frontend seamlessly:

```powershell
# Start FastAPI Server (serves API on :8000 and PWA frontend on http://localhost:8000)
python -m uvicorn app.main:app --app-dir gamified/backend --host 0.0.0.0 --port 8000 --reload
```

Open your browser at **`http://localhost:8000`** to access the complete application!

*(Optional Frontend Development Server)*:
If you wish to run the Vite hot-reloading dev server separately:
```powershell
cd gamified/frontend
npm run dev
```

---

## 🔑 Demo Login Personas (Instant 1-Click Testing)

No setup required. You can either click the one-click demo buttons on the Landing / Login pages, or use:

| Role | Name | Email | Password | Features Accessible |
| :--- | :--- | :--- | :--- | :--- |
| **Student** | Shreya Tambade | `shreya@rural.edu` | `RuralLearn2026!` | Grade 6, Kannada default, 320 XP, Fractions focus |
| **Student** | Omkar Tambade | `omkar@rural.edu` | `RuralLearn2026!` | Grade 7, English default, 580 XP, Decimals focus |
| **Teacher** | Poonam Khandekar | `poonam@rural.edu` | `RuralLearn2026!` | Cohort Analytics, Mastery Heatmaps, CSV Export |

---

## 🌐 Supported Indic Languages

1. **ಕನ್ನಡ (Kannada)** - `kn`
2. **English** - `en`
3. **हिन्दी (Hindi)** - `hi`
4. **தமிழ் (Tamil)** - `ta`
5. **తెలుగు (Telugu)** - `te`

*Technical terms like Numerator, Denominator, Photosynthesis, Chlorophyll, Perimeter, Conductor, and Insulator are preserved in bilingual script pairings to ensure standardized STEM alignment.*

---

## 📄 License
This project is open-source and developed for academic and engineering research purposes under the MIT License.
