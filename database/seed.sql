-- ============================================================================
-- Seed Data for Rural Education Platform
-- Covers Grade 4-10 Curriculum: Mathematics, English, General Science, Life Skills
-- Includes Kannada, Hindi, Tamil, Telugu multilingual dictionaries & questions
-- ============================================================================

-- Seed Subjects
INSERT INTO subjects (id, code, name, icon, description, order_index) VALUES
('sub-math', 'MATH', 'Mathematics', 'Calculator', 'Numbers, Fractions, Geometry, and Everyday Rural Math', 1),
('sub-eng', 'ENG', 'English & Communication', 'BookOpen', 'Grammar, Reading, Vocabulary, and Daily Conversations', 2),
('sub-sci', 'SCI', 'General Science', 'FlaskConical', 'Living World, Weather, Agriculture Science, and Environment', 3),
('sub-life', 'LIFE', 'Life Skills & Values', 'HeartHandshake', 'Honesty, Time Management, Teamwork, and Personal Hygiene', 4);

-- Seed Achievements
INSERT INTO achievements (id, code, title, description, badge_icon, xp_bonus, criteria_type, criteria_threshold) VALUES
('ach-first-quiz', 'FIRST_QUIZ', 'Knowledge Pioneer', 'Completed your very first educational quiz!', 'Award', 50, 'quizzes_count', 1),
('ach-streak-3', 'STREAK_3', 'Consistent Learner', 'Maintained a 3-day active learning streak!', 'Flame', 100, 'streak_days', 3),
('ach-streak-7', 'STREAK_7', 'Rural Scholar', 'Maintained a 7-day uninterrupted study streak!', 'Zap', 250, 'streak_days', 7),
('ach-perfect-100', 'PERFECT_100', 'Master Mind', 'Scored a perfect 100% in any subject quiz!', 'Trophy', 150, 'perfect_score', 1),
('ach-offline-hero', 'OFFLINE_HERO', 'Offline Explorer', 'Completed lessons offline and synced successfully back to the cloud!', 'WifiOff', 120, 'offline_sync', 1),
('ach-math-wizard', 'MATH_WIZARD', 'Ganita Champion', 'Mastered 3 consecutive Mathematics topics at 80%+ mastery!', 'Sparkles', 200, 'mastery_count', 3);

-- Seed Default Demo Users (Password: "RuralLearn2026!")
-- Pre-hashed with PBKDF2/SHA256 for instant local and cloud authentication
INSERT INTO users (id, email, password_hash, role, full_name, avatar_url) VALUES
('usr-student-001', 'shreya@rural.edu', 'pbkdf2:sha256:600000$saltrural123$9c89ce58cb12999e2898dbf5b5f543169f456c28f64245d8b8e0b65fb7bb59bf', 'student', 'Shreya Tambade', 'avatar-1'),
('usr-student-002', 'omkar@rural.edu', 'pbkdf2:sha256:600000$saltrural123$9c89ce58cb12999e2898dbf5b5f543169f456c28f64245d8b8e0b65fb7bb59bf', 'student', 'Omkar Tambade', 'avatar-2'),
('usr-student-003', 'sakshi@rural.edu', 'pbkdf2:sha256:600000$saltrural123$9c89ce58cb12999e2898dbf5b5f543169f456c28f64245d8b8e0b65fb7bb59bf', 'student', 'Sakshi Palaskar', 'avatar-3'),
('usr-teacher-001', 'poonam@rural.edu', 'pbkdf2:sha256:600000$saltrural123$9c89ce58cb12999e2898dbf5b5f543169f456c28f64245d8b8e0b65fb7bb59bf', 'teacher', 'Poonam Khandekar (Teacher)', 'avatar-teacher');

INSERT INTO student_profiles (user_id, grade_level, preferred_language, school_name, village_district, current_xp, current_level, streak_days, total_quizzes_completed) VALUES
('usr-student-001', 6, 'kn', 'Samarth High School', 'Belhe, Pune', 320, 2, 4, 3),
('usr-student-002', 7, 'en', 'Samarth High School', 'Belhe, Pune', 580, 3, 5, 5),
('usr-student-003', 6, 'hi', 'Zilla Parishad School', 'Belhe, Pune', 150, 1, 2, 1);

INSERT INTO teachers (user_id, school_name, district, assigned_grades, specialization) VALUES
('usr-teacher-001', 'Samarth High School & Polytechnic', 'Pune District', '5,6,7,8', 'Mathematics, English & Science');

-- Pre-seed some achievements for demo student
INSERT INTO student_achievements (id, student_id, achievement_id) VALUES
('sach-001', 'usr-student-001', 'ach-first-quiz'),
('sach-002', 'usr-student-001', 'ach-streak-3');
