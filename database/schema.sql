-- ============================================================================
-- AI-Powered Gamified Learning Platform for Rural Education
-- Database Schema for PostgreSQL / Supabase & SQLite Compatibility
-- ============================================================================

-- Drop tables if needed for clean migrations
DROP TABLE IF EXISTS offline_sync_records;
DROP TABLE IF EXISTS ai_tutor_conversations;
DROP TABLE IF EXISTS student_achievements;
DROP TABLE IF EXISTS achievements;
DROP TABLE IF EXISTS xp_transactions;
DROP TABLE IF EXISTS learning_recommendations;
DROP TABLE IF EXISTS knowledge_mastery;
DROP TABLE IF EXISTS student_responses;
DROP TABLE IF EXISTS quiz_attempts;
DROP TABLE IF EXISTS questions;
DROP TABLE IF EXISTS lessons;
DROP TABLE IF EXISTS subjects;
DROP TABLE IF EXISTS teachers;
DROP TABLE IF EXISTS student_profiles;
DROP TABLE IF EXISTS users;

-- 1. Users Table
CREATE TABLE users (
    id VARCHAR(64) PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('student', 'teacher', 'admin')),
    full_name VARCHAR(255) NOT NULL,
    avatar_url VARCHAR(512) DEFAULT 'avatar-1',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Student Profiles
CREATE TABLE student_profiles (
    user_id VARCHAR(64) PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    grade_level INTEGER NOT NULL DEFAULT 5,
    preferred_language VARCHAR(10) NOT NULL DEFAULT 'en' CHECK (preferred_language IN ('en', 'kn', 'hi', 'ta', 'te')),
    school_name VARCHAR(255) DEFAULT 'Rural Govt High School',
    village_district VARCHAR(255) DEFAULT 'Belhe, Pune',
    current_xp INTEGER NOT NULL DEFAULT 0,
    current_level INTEGER NOT NULL DEFAULT 1,
    streak_days INTEGER NOT NULL DEFAULT 1,
    last_quiz_date VARCHAR(32),
    total_quizzes_completed INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Teachers Table
CREATE TABLE teachers (
    user_id VARCHAR(64) PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    school_name VARCHAR(255) NOT NULL,
    district VARCHAR(255) NOT NULL,
    assigned_grades VARCHAR(64) DEFAULT '4,5,6,7,8,9,10',
    specialization VARCHAR(128) DEFAULT 'Mathematics & Science',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 4. Subjects Table
CREATE TABLE subjects (
    id VARCHAR(32) PRIMARY KEY,
    code VARCHAR(32) UNIQUE NOT NULL,
    name VARCHAR(128) NOT NULL,
    icon VARCHAR(64) NOT NULL,
    description TEXT,
    order_index INTEGER DEFAULT 0
);

-- 5. Lessons Table
CREATE TABLE lessons (
    id VARCHAR(64) PRIMARY KEY,
    subject_id VARCHAR(32) NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    topic VARCHAR(128) NOT NULL,
    difficulty_level VARCHAR(20) NOT NULL CHECK (difficulty_level IN ('beginner', 'intermediate', 'advanced')),
    title VARCHAR(255) NOT NULL,
    summary TEXT,
    content TEXT NOT NULL,
    key_terms JSON,
    order_index INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 6. Questions Table
CREATE TABLE questions (
    id VARCHAR(64) PRIMARY KEY,
    lesson_id VARCHAR(64) REFERENCES lessons(id) ON DELETE SET NULL,
    subject_id VARCHAR(32) NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    topic VARCHAR(128) NOT NULL,
    difficulty_level VARCHAR(20) NOT NULL CHECK (difficulty_level IN ('beginner', 'intermediate', 'advanced')),
    question_text TEXT NOT NULL,
    options JSON NOT NULL, -- list of 4 options
    correct_option_index INTEGER NOT NULL CHECK (correct_option_index >= 0 AND correct_option_index <= 3),
    explanation TEXT NOT NULL,
    hint TEXT NOT NULL,
    translations JSON, -- localized versions: kn, hi, ta, te
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 7. Quiz Attempts Table
CREATE TABLE quiz_attempts (
    id VARCHAR(64) PRIMARY KEY,
    student_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    subject_id VARCHAR(32) NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    topic VARCHAR(128) NOT NULL,
    difficulty_level VARCHAR(20) NOT NULL,
    total_questions INTEGER NOT NULL,
    correct_answers INTEGER NOT NULL,
    score_percentage REAL NOT NULL,
    xp_earned INTEGER NOT NULL DEFAULT 0,
    time_taken_seconds INTEGER DEFAULT 0,
    is_offline_synced BOOLEAN DEFAULT FALSE,
    client_uuid VARCHAR(128) UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. Student Responses Table (Granular for Knowledge Tracing)
CREATE TABLE student_responses (
    id VARCHAR(64) PRIMARY KEY,
    attempt_id VARCHAR(64) NOT NULL REFERENCES quiz_attempts(id) ON DELETE CASCADE,
    student_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    question_id VARCHAR(64) NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    topic VARCHAR(128) NOT NULL,
    selected_option INTEGER NOT NULL,
    is_correct BOOLEAN NOT NULL,
    response_time_seconds REAL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 9. Knowledge Mastery Table (Updated via DKT / BKT Engine)
CREATE TABLE knowledge_mastery (
    id VARCHAR(64) PRIMARY KEY,
    student_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    subject_id VARCHAR(32) NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    topic VARCHAR(128) NOT NULL,
    mastery_score REAL NOT NULL DEFAULT 0.5, -- Range 0.0 to 1.0
    bkt_p_known REAL DEFAULT 0.5,
    dkt_predicted_prob REAL DEFAULT 0.5,
    weak_topic_flag BOOLEAN DEFAULT FALSE,
    total_attempts INTEGER DEFAULT 0,
    consecutive_correct INTEGER DEFAULT 0,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_student_subject_topic UNIQUE (student_id, subject_id, topic)
);

-- 10. Learning Recommendations Table (Updated Adaptively)
CREATE TABLE learning_recommendations (
    id VARCHAR(64) PRIMARY KEY,
    student_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    subject_id VARCHAR(32) NOT NULL REFERENCES subjects(id) ON DELETE CASCADE,
    topic VARCHAR(128) NOT NULL,
    recommended_difficulty VARCHAR(20) NOT NULL CHECK (recommended_difficulty IN ('beginner', 'intermediate', 'advanced')),
    recommendation_type VARCHAR(64) NOT NULL, -- e.g. 'remedial', 'concept_reinforcement', 'mastery_challenge'
    title VARCHAR(255) NOT NULL,
    reason TEXT NOT NULL,
    lesson_id VARCHAR(64) REFERENCES lessons(id) ON DELETE SET NULL,
    priority_score INTEGER DEFAULT 1, -- 1=high, 2=med, 3=low
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 11. XP Transactions Table
CREATE TABLE xp_transactions (
    id VARCHAR(64) PRIMARY KEY,
    student_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    amount INTEGER NOT NULL,
    source VARCHAR(64) NOT NULL, -- 'quiz_completion', 'streak_bonus', 'achievement_unlock', 'ai_tutor_interaction'
    description VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 12. Achievements Table
CREATE TABLE achievements (
    id VARCHAR(64) PRIMARY KEY,
    code VARCHAR(64) UNIQUE NOT NULL,
    title VARCHAR(128) NOT NULL,
    description TEXT NOT NULL,
    badge_icon VARCHAR(64) NOT NULL,
    xp_bonus INTEGER DEFAULT 50,
    criteria_type VARCHAR(64) NOT NULL, -- 'quizzes_count', 'streak_days', 'perfect_score', 'mastery_count', 'offline_sync'
    criteria_threshold INTEGER NOT NULL
);

-- 13. Student Achievements Junction Table
CREATE TABLE student_achievements (
    id VARCHAR(64) PRIMARY KEY,
    student_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    achievement_id VARCHAR(64) NOT NULL REFERENCES achievements(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_student_achievement UNIQUE (student_id, achievement_id)
);

-- 14. AI Tutor Conversations (RAG logging)
CREATE TABLE ai_tutor_conversations (
    id VARCHAR(64) PRIMARY KEY,
    student_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    question_text TEXT NOT NULL,
    language VARCHAR(10) DEFAULT 'en',
    retrieved_chunks JSON,
    ai_response TEXT NOT NULL,
    socratic_hint TEXT,
    confidence_score REAL DEFAULT 0.9,
    was_helpful BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 15. Offline Synchronization Records
CREATE TABLE offline_sync_records (
    id VARCHAR(64) PRIMARY KEY,
    sync_batch_id VARCHAR(64) NOT NULL,
    student_id VARCHAR(64) NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    records_count INTEGER NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'synced', -- 'synced', 'conflict_resolved', 'duplicate_ignored'
    details JSON,
    client_generated_at TIMESTAMP,
    synced_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ----------------------------------------------------------------------------
-- Performance Indexes
-- ----------------------------------------------------------------------------
CREATE INDEX idx_student_profiles_grade ON student_profiles(grade_level);
CREATE INDEX idx_questions_topic_diff ON questions(subject_id, topic, difficulty_level);
CREATE INDEX idx_quiz_attempts_student ON quiz_attempts(student_id, created_at DESC);
CREATE INDEX idx_student_responses_topic ON student_responses(student_id, topic);
CREATE INDEX idx_knowledge_mastery_student ON knowledge_mastery(student_id);
CREATE INDEX idx_recommendations_student ON learning_recommendations(student_id, is_completed);
CREATE INDEX idx_xp_student ON xp_transactions(student_id, created_at DESC);
CREATE INDEX idx_quiz_client_uuid ON quiz_attempts(client_uuid);
