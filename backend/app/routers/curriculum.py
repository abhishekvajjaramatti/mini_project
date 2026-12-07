"""
Curriculum and Educational Content Router
=========================================
Delivers:
- Subject hierarchies (Mathematics, English, Science, Life Skills)
- Lessons and topic summaries with rural analogies
- Multilingual question banks with technical terms preserved
- Complete offline downloadable curriculum package
"""

import json
from fastapi import APIRouter, Query, HTTPException
from typing import Optional

from app.database import get_db_connection
from app.services.multilingual_service import multilingual_engine

router = APIRouter(prefix="/api/curriculum", tags=["Curriculum"])

@router.get("/subjects")
def get_subjects():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT s.*, 
               (SELECT COUNT(*) FROM lessons WHERE subject_id = s.id) as lessons_count,
               (SELECT COUNT(*) FROM questions WHERE subject_id = s.id) as questions_count
        FROM subjects s
        ORDER BY s.order_index ASC
    """)
    rows = cursor.fetchall()
    conn.close()
    return [dict(r) for r in rows]

@router.get("/lessons")
def get_lessons(subject_id: Optional[str] = None, topic: Optional[str] = None):
    conn = get_db_connection()
    cursor = conn.cursor()
    
    query = "SELECT * FROM lessons"
    params = []
    conditions = []
    
    if subject_id:
        conditions.append("subject_id = ?")
        params.append(subject_id)
    if topic:
        conditions.append("topic = ?")
        params.append(topic)
        
    if conditions:
        query += " WHERE " + " AND ".join(conditions)
    query += " ORDER BY order_index ASC"

    cursor.execute(query, params)
    rows = cursor.fetchall()
    conn.close()
    
    result = []
    for r in rows:
        d = dict(r)
        if isinstance(d.get("key_terms"), str):
            try:
                d["key_terms"] = json.loads(d["key_terms"])
            except Exception:
                pass
        result.append(d)
    return result

@router.get("/questions")
def get_questions(
    subject_id: Optional[str] = None,
    topic: Optional[str] = None,
    difficulty_level: Optional[str] = None,
    language: str = "en",
    limit: int = 10
):
    conn = get_db_connection()
    cursor = conn.cursor()

    query = "SELECT * FROM questions"
    params = []
    conditions = []

    if subject_id:
        conditions.append("subject_id = ?")
        params.append(subject_id)
    if topic:
        conditions.append("topic = ?")
        params.append(topic)
    if difficulty_level:
        conditions.append("difficulty_level = ?")
        params.append(difficulty_level)

    if conditions:
        query += " WHERE " + " AND ".join(conditions)
    query += " ORDER BY RANDOM() LIMIT ?"
    params.append(limit)

    cursor.execute(query, params)
    rows = cursor.fetchall()
    conn.close()

    result = []
    for r in rows:
        d = dict(r)
        if isinstance(d.get("options"), str):
            try:
                d["options"] = json.loads(d["options"])
            except Exception:
                pass
        if isinstance(d.get("translations"), str):
            try:
                d["translations"] = json.loads(d["translations"])
            except Exception:
                pass

        # Apply localization for selected language
        localized = multilingual_engine.localize_question(d, language)
        result.append(localized)

    return result

@router.get("/offline-package")
def get_offline_curriculum_package():
    """
    Exports complete curriculum payload (subjects, lessons, questions, glossary)
    for storage in browser IndexedDB for offline quiz taking and lesson reading.
    """
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM subjects ORDER BY order_index ASC")
    subjects = [dict(r) for r in cursor.fetchall()]

    cursor.execute("SELECT * FROM lessons ORDER BY order_index ASC")
    lessons = [dict(r) for r in cursor.fetchall()]

    cursor.execute("SELECT * FROM questions")
    questions = []
    for r in cursor.fetchall():
        d = dict(r)
        for key in ["options", "translations"]:
            if isinstance(d.get(key), str):
                try:
                    d[key] = json.loads(d[key])
                except Exception:
                    pass
        questions.append(d)

    cursor.execute("SELECT * FROM achievements")
    achievements = [dict(r) for r in cursor.fetchall()]

    conn.close()

    return {
        "version": "1.0-rural-pwa",
        "packaged_at": "2026-11-15T23:50:00Z",
        "subjects": subjects,
        "lessons": lessons,
        "questions": questions,
        "achievements": achievements,
        "glossary": multilingual_engine.ui_strings
    }
