# System Architecture and Methodology Documentation

## 1. System Architecture Diagram

```mermaid
graph TD
    subgraph Presentation_Layer ["1. Presentation Layer (React + TypeScript + Tailwind CSS)"]
        UI_Home["Landing Page / Auth Portal"]
        UI_Dash["Student & Teacher Dashboards"]
        UI_Quiz["Interactive Quiz Engine (Timer, Hints, Multilingual View)"]
        UI_Tutor["AI Socratic Tutor Chat Interface"]
        UI_Adaptive["Adaptive Recommendation View"]
        UI_Gamify["Rewards & Badges Shelf"]
        UI_Offline["Offline Sync & PWA Hub"]
    end

    subgraph Offline_PWA_Layer ["5. Offline & Client Cache Layer (PWA / Browser)"]
        SW["Service Worker (Static Asset Caching)"]
        IDB_Curric["IndexedDB: Cached Curriculum Package"]
        IDB_Queue["IndexedDB: Offline Quiz Attempts Queue"]
        SyncEngineClient["Client Sync Engine (UUID Deduplication)"]
    end

    subgraph Backend_Layer ["2. Application & Backend Layer (FastAPI REST Service)"]
        Router_Auth["Auth Router (PBKDF2 & JWT Sessions)"]
        Router_Curric["Curriculum Router"]
        Router_Quiz["Quiz Submission Router"]
        Router_Rec["Adaptive Recommendation Router"]
        Router_Tutor["RAG Tutor Router"]
        Router_Sync["Offline Batch Sync Router (/api/sync/batch)"]
        Router_Teacher["Teacher Analytics & Export Router"]
    end

    subgraph AI_ML_Layer ["3. AI / Machine Learning & Knowledge Tracing Engine"]
        M_LR["Baseline Logistic Regression"]
        M_RF["Random Forest Classifier"]
        M_XGB["XGBoost Performance Predictor"]
        M_BKT["Bayesian Knowledge Tracing (Corbett-Anderson 4-Param)"]
        M_DKT["Deep Knowledge Tracing (PyTorch LSTM Neural Network)"]
        M_SAKT["Self-Attentive Knowledge Tracing (SAKT Multihead Attn)"]
        M_RecEngine["Hybrid Adaptive Recommendation Engine"]
        M_RAG["RAG Socratic Engine (TF-IDF Vector + Gemini API Fallback)"]
    end

    subgraph Multilingual_Layer ["4. Multilingual & NLP Layer (AI4Bharat Guidelines)"]
        Glossary["Bilingual Technical Terminology Glossary"]
        Lang_KN["ಕನ್ನಡ (Kannada)"]
        Lang_EN["English"]
        Lang_HI["हिन्दी (Hindi)"]
        Lang_TA["தமிழ் (Tamil)"]
        Lang_TE["తెలుగు (Telugu)"]
    end

    subgraph Database_Layer ["Database & Persistence (SQLite / PostgreSQL / Supabase)"]
        DB_Users["users & student_profiles"]
        DB_Curric["subjects, lessons & questions"]
        DB_Attempts["quiz_attempts & student_responses"]
        DB_KM["knowledge_mastery (DKT/BKT states)"]
        DB_Recs["learning_recommendations"]
        DB_Gamify["achievements, xp_transactions & badges"]
        DB_Sync["offline_sync_records"]
    end

    %% Presentation to Backend / Offline
    UI_Home --> Router_Auth
    UI_Quiz --> Router_Quiz
    UI_Quiz -.->|If Disconnected| IDB_Queue
    UI_Tutor --> Router_Tutor
    UI_Adaptive --> Router_Rec
    UI_Offline --> SyncEngineClient
    SyncEngineClient --> Router_Sync

    %% Offline Layer connections
    SW --> UI_Home
    IDB_Curric -.->|Serve Cached Questions| UI_Quiz
    Router_Curric -->|Download Package| IDB_Curric

    %% Backend to AI/ML
    Router_Quiz --> M_DKT
    Router_Quiz --> M_BKT
    Router_Quiz --> M_RecEngine
    Router_Sync --> M_DKT
    Router_Tutor --> M_RAG
    Router_Curric --> Glossary

    %% Multilingual connections
    Glossary --> Lang_KN
    Glossary --> Lang_HI
    Glossary --> Lang_TA
    Glossary --> Lang_TE
    Glossary --> Lang_EN
    M_RAG --> Glossary

    %% Backend to Database
    Router_Auth --> DB_Users
    Router_Curric --> DB_Curric
    Router_Quiz --> DB_Attempts
    M_DKT --> DB_KM
    M_RecEngine --> DB_Recs
    Router_Quiz --> DB_Gamify
    Router_Sync --> DB_Sync
    Router_Teacher --> DB_KM
    Router_Teacher --> DB_Attempts
```

---

## 2. Proposed Methodology Flowchart

```mermaid
flowchart TD
    Start(["Student Logs into Platform"]) --> CheckNet{"Internet Available?"}
    
    CheckNet -- Yes --> FetchOnline["Fetch Real-Time Curriculum & Active DKT Recommendations"]
    CheckNet -- No --> FetchOffline["Load Offline Curriculum from Browser IndexedDB Cache"]

    FetchOnline --> StartQuiz["Student Selects Subject & Begins Quiz"]
    FetchOffline --> StartQuiz

    StartQuiz --> StudentAnswer["Student Answers Question (Timer & Socratic Hints Available)"]
    StudentAnswer --> StoreAttempt{"Online or Offline?"}

    StoreAttempt -- Online --> SubmitCloud["Submit to Backend (/api/quiz/submit)"]
    StoreAttempt -- Offline --> QueueIDB["Queue in IndexedDB (uuid, timestamp, responses)"]

    SubmitCloud --> DKT_Engine["Execute Deep Knowledge Tracing (LSTM) & BKT Update"]
    QueueIDB -.-> Reconnect{"Network Reconnected?"}
    Reconnect -- Yes --> BatchSync["Trigger Auto Batch Sync (/api/sync/batch)"]
    BatchSync --> DKT_Engine

    DKT_Engine --> UpdateMastery["Update Topic Mastery Vector (0.0 to 1.0)"]
    UpdateMastery --> CheckMastery{"Is Topic Mastery < 0.55?"}

    CheckMastery -- Yes (Weak) --> RecBeginner["Recommend Beginner Foundational Lesson & Remedial Quiz"]
    CheckMastery -- No (0.55 - 0.79) --> RecInter["Recommend Intermediate Skill Reinforcement"]
    CheckMastery -- Mastered (>= 0.80) --> RecAdv["Unlock Advanced Quest & Bonus XP Challenge"]

    RecBeginner --> Gamify["Calculate XP, Level Up, & Verify Badge Triggers"]
    RecInter --> Gamify
    RecAdv --> Gamify

    Gamify --> DoubtCheck{"Student Has Concept Doubts?"}
    DoubtCheck -- Yes --> RAG_Tutor["Query Socratic RAG Tutor (Curriculum Grounded + Farming Analogy)"]
    DoubtCheck -- No --> Finish(["Next Learning Step on World Map"])
    RAG_Tutor --> Finish
```

---

## 3. High-Level Block Diagram

```mermaid
graph LR
    subgraph Client_App ["Client PWA Application"]
        UI["React 19 + TypeScript + Tailwind UI"]
        SW_Block["Service Worker"]
        IDB_Block["IndexedDB Engine"]
    end

    subgraph API_Gateway ["FastAPI Application Gateway"]
        Auth_GW["Authentication & Access Control"]
        Sync_GW["Conflict-Free Sync Handler"]
        Analytics_GW["Classroom Analytics Aggregator"]
    end

    subgraph Knowledge_Engine ["Adaptive AI & Knowledge Tracing"]
        DKT_LSTM["DKT LSTM Model"]
        SAKT_Attn["SAKT Transformer Model"]
        BKT_Model["Bayesian Knowledge Tracing"]
        XGB_Model["XGBoost Predictor"]
    end

    subgraph Pedagogy_Engine ["Pedagogy & Multilingual Intelligence"]
        RAG_Tutor["Socratic RAG Engine"]
        Glossary_Engine["Indic Terminology Engine"]
        Rural_Analogies["Rural Contextual Analogy Base"]
    end

    subgraph Storage ["Relational Persistence"]
        DB["PostgreSQL / SQLite Database"]
    end

    Client_App <==>|REST JSON / PWA Sync| API_Gateway
    API_Gateway <==> Knowledge_Engine
    API_Gateway <==> Pedagogy_Engine
    API_Gateway <==> Storage
```

---

## 4. Unified Modeling Language (UML) Diagrams

### 4.1 UML Use Case Diagram

```mermaid
graph LR
    Student((Student))
    Teacher((Teacher))
    System((PWA Background Sync))

    UC1["Register & Select Language (KN, EN, HI, TA, TE)"]
    UC2["Take Adaptive Subject Quiz (Math, English, Science, Life Skills)"]
    UC3["Request Socratic Progressive Hint"]
    UC4["Ask Doubts to RAG AI Tutor"]
    UC5["Take Quizzes in Offline Mode"]
    UC6["View Badges, Level Progression & Leaderboard"]
    UC7["Monitor Cohort Topic Mastery Heatmap"]
    UC8["Receive Weak-Topic Classroom Alerts"]
    UC9["Export Class Performance Report (CSV)"]
    UC10["Reconcile Offline Quiz Attempts & Deduplicate"]

    Student --> UC1
    Student --> UC2
    Student --> UC3
    Student --> UC4
    Student --> UC5
    Student --> UC6

    Teacher --> UC7
    Teacher --> UC8
    Teacher --> UC9

    System --> UC10
```

### 4.2 UML Sequence Diagram: Student Quiz Submission & Adaptive Tracing

```mermaid
sequenceDiagram
    autonumber
    actor Student
    participant UI as Interactive Quiz UI
    participant API as FastAPI Backend
    participant DKT as DKT LSTM Engine
    participant Rec as Recommendation Engine
    participant Gamify as Gamification Engine
    participant DB as SQLite / PostgreSQL

    Student->>UI: Selects option & clicks "Submit Answer"
    UI->>UI: Calculate response time & check timer
    UI->>API: POST /api/quiz/submit (student_id, responses, client_uuid)
    
    API->>DB: INSERT INTO quiz_attempts & student_responses
    
    API->>DKT: process_quiz_submission(student_id, responses)
    DKT->>DB: Fetch chronological interaction sequence
    DKT->>DKT: Forward pass through PyTorch LSTM
    DKT->>DKT: Compute Corbett-Anderson BKT update
    DKT->>DB: UPSERT INTO knowledge_mastery (hybrid score, weak flag)
    
    API->>Gamify: process_student_gamification(correct_answers, total)
    Gamify->>Gamify: Calculate XP bonus, new level, streak check
    Gamify->>DB: Check & unlock achievements (e.g. FIRST_QUIZ, PERFECT_100)
    
    API->>Rec: generate_recommendations_for_student(student_id)
    Rec->>DB: Query updated topic masteries (< 0.55 = remedial)
    Rec->>DB: UPSERT INTO learning_recommendations
    
    API-->>UI: Return 200 OK (score, XP, new mastery vector, unlocked badges)
    UI->>Student: Display celebration screen & Next Adaptive Quest
```

### 4.3 UML Class Diagram (Domain Model)

```mermaid
classDiagram
    class User {
        +String id
        +String email
        +String password_hash
        +String role
        +String full_name
        +String avatar_url
    }

    class StudentProfile {
        +String user_id
        +int grade_level
        +String preferred_language
        +String school_name
        +int current_xp
        +int current_level
        +int streak_days
    }

    class Subject {
        +String id
        +String code
        +String name
        +String icon
        +String description
    }

    class Lesson {
        +String id
        +String subject_id
        +String topic
        +String difficulty_level
        +String title
        +String content
        +String rural_analogy
    }

    class Question {
        +String id
        +String subject_id
        +String topic
        +String difficulty_level
        +String question_text
        +List options
        +int correct_option_index
        +String explanation
        +String hint
        +Map translations
    }

    class QuizAttempt {
        +String id
        +String student_id
        +String subject_id
        +int total_questions
        +int correct_answers
        +float score_percentage
        +int xp_earned
        +bool is_offline_synced
        +String client_uuid
    }

    class KnowledgeMastery {
        +String id
        +String student_id
        +String topic
        +float mastery_score
        +float bkt_p_known
        +float dkt_predicted_prob
        +bool weak_topic_flag
    }

    class LearningRecommendation {
        +String id
        +String student_id
        +String topic
        +String recommended_difficulty
        +String recommendation_type
        +String reason
        +int priority_score
    }

    User "1" --> "1" StudentProfile : has
    Subject "1" --> "*" Lesson : contains
    Subject "1" --> "*" Question : categorizes
    StudentProfile "1" --> "*" QuizAttempt : attempts
    StudentProfile "1" --> "*" KnowledgeMastery : tracks
    StudentProfile "1" --> "*" LearningRecommendation : receives
```

### 4.4 UML State Machine: Student Knowledge Mastery State

```mermaid
stateDiagram-v2
    [*] --> Unassessed : New Student Registration

    Unassessed --> FoundationalNeedsHelp : Diagnostic / Early Quiz Incorrect (Mastery < 0.55)
    Unassessed --> ConceptDeveloping : Initial Quiz Partial Success (0.55 <= Mastery < 0.80)
    Unassessed --> Mastered : Initial Quiz High Accuracy (Mastery >= 0.80)

    FoundationalNeedsHelp --> ConceptDeveloping : Completes Beginner Remedial Lesson + Quizzes Correctly
    FoundationalNeedsHelp --> FoundationalNeedsHelp : Persisting Confusion -> Socratic RAG AI Hints Offered

    ConceptDeveloping --> Mastered : 3 Consecutive Correct intermediate responses (BKT & DKT Increase)
    ConceptDeveloping --> FoundationalNeedsHelp : Misconceptions Detected (Mastery drops below 0.55)

    Mastered --> ExpertQuest : Unlocks High-Tier Challenge & Ganita Champion Badge
    Mastered --> ConceptDeveloping : Memory Slip / Inactivity Decay over 14 Days
```
