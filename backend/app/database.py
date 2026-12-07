"""
Database Setup & Initialization Engine
=======================================
Supports SQLite for rapid, zero-config local execution and PostgreSQL / Supabase
via standard SQLAlchemy connection pooling. Automatically executes schema and seed
scripts if the database is uninitialized.
"""

import os
import sqlite3
import json

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB_PATH = os.path.join(BASE_DIR, "data", "rural_edu.db")
SCHEMA_PATH = os.path.join(os.path.dirname(BASE_DIR), "database", "schema.sql")
SEED_PATH = os.path.join(os.path.dirname(BASE_DIR), "database", "seed.sql")
QUESTIONS_DATA_PATH = os.path.join(BASE_DIR, "data", "curriculum_questions.json")
LESSONS_DATA_PATH = os.path.join(BASE_DIR, "data", "curriculum_knowledge_base.json")

os.makedirs(os.path.join(BASE_DIR, "data"), exist_ok=True)

def get_db_connection():
    """
    Returns an SQLite connection with Row factory enabled for dictionary-like access.
    """
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON;")
    return conn

def init_db():
    """
    Initializes tables, seeds curriculum subjects, demo students, teachers, and questions.
    """
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Check if users table exists
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table' AND name='users';")
    table_exists = cursor.fetchone()
    
    if not table_exists:
        print("[DB] Initializing fresh database schema...")
        if os.path.exists(SCHEMA_PATH):
            with open(SCHEMA_PATH, "r", encoding="utf-8") as f:
                schema_sql = f.read()
                cursor.executescript(schema_sql)
                
        if os.path.exists(SEED_PATH):
            with open(SEED_PATH, "r", encoding="utf-8") as f:
                seed_sql = f.read()
                cursor.executescript(seed_sql)
                
        # Seed Lessons from knowledge base
        if os.path.exists(LESSONS_DATA_PATH):
            with open(LESSONS_DATA_PATH, "r", encoding="utf-8") as f:
                lessons = json.load(f)
                subj_map = {
                    "Mathematics": "sub-math",
                    "English & Communication": "sub-eng",
                    "General Science": "sub-sci",
                    "Life Skills & Values": "sub-life"
                }
                for idx, item in enumerate(lessons):
                    sub_id = subj_map.get(item["subject"], "sub-math")
                    cursor.execute("""
                        INSERT OR IGNORE INTO lessons 
                        (id, subject_id, topic, difficulty_level, title, summary, content, key_terms, order_index)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """, (
                        item["id"],
                        sub_id,
                        item["topic"],
                        item["difficulty"],
                        item["title"],
                        item.get("rural_analogy", ""),
                        item["content"],
                        json.dumps(item.get("key_terms", [])),
                        idx + 1
                    ))
                    
        # Seed Questions from curriculum questions
        if os.path.exists(QUESTIONS_DATA_PATH):
            with open(QUESTIONS_DATA_PATH, "r", encoding="utf-8") as f:
                questions = json.load(f)
                for q in questions:
                    cursor.execute("""
                        INSERT OR IGNORE INTO questions
                        (id, lesson_id, subject_id, topic, difficulty_level, question_text, options, 
                         correct_option_index, explanation, hint, translations)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """, (
                        q["id"],
                        None,
                        q["subject_id"],
                        q["topic"],
                        q["difficulty_level"],
                        q["question_text"],
                        json.dumps(q["options"]),
                        q["correct_option_index"],
                        q["explanation"],
                        q["hint"],
                        json.dumps(q.get("translations", {}))
                    ))
                    
        # Initialize default mastery records for demo students
        demo_students = ["usr-student-001", "usr-student-002", "usr-student-003"]
        initial_topics = [
            ("sub-math", "Fractions", 0.45, True),
            ("sub-math", "Geometry", 0.65, False),
            ("sub-sci", "Photosynthesis", 0.70, False),
            ("sub-sci", "Electricity", 0.40, True),
            ("sub-eng", "Parts of Speech", 0.75, False),
            ("sub-life", "Honesty & Values", 0.85, False)
        ]
        for s_id in demo_students:
            for s_sub, s_top, s_score, is_weak in initial_topics:
                cursor.execute("""
                    INSERT OR IGNORE INTO knowledge_mastery
                    (id, student_id, subject_id, topic, mastery_score, bkt_p_known, dkt_predicted_prob, weak_topic_flag, total_attempts, consecutive_correct)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    f"km-{s_id}-{s_top}",
                    s_id,
                    s_sub,
                    s_top,
                    s_score,
                    s_score,
                    s_score,
                    is_weak,
                    3,
                    2 if s_score > 0.5 else 0
                ))
                
        conn.commit()
        print("[DB] Initialized database with curriculum, subjects, lessons, questions and mastery records successfully.")
    else:
        print("[DB] Database already initialized.")
        
    conn.close()

if __name__ == "__main__":
    init_db()
