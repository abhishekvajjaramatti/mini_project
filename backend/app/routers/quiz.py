"""
Quiz Processing & Knowledge State Updates Router
================================================
Handles online quiz submissions:
1. Records QuizAttempt and StudentResponse rows
2. Invokes DKT LSTM & BKT knowledge tracing engine
3. Calculates XP, level progression, and badges
4. Triggers adaptive recommendation refresh
"""

import uuid
from datetime import datetime
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional

from app.database import get_db_connection
from app.services.kt_service import kt_engine
from app.services.gamification_service import gamification_engine
from app.services.recommendation_service import recommendation_engine

router = APIRouter(prefix="/api/quiz", tags=["Quiz"])

class QuestionResponseItem(BaseModel):
    question_id: str
    topic: str
    selected_option: int
    is_correct: bool
    response_time_seconds: float = 10.0

class QuizSubmitRequest(BaseModel):
    student_id: str
    subject_id: str
    topic: str
    difficulty_level: str
    total_questions: int
    correct_answers: int
    time_taken_seconds: int = 30
    responses: List[QuestionResponseItem]
    client_uuid: Optional[str] = None

@router.post("/submit")
def submit_quiz(req: QuizSubmitRequest):
    conn = get_db_connection()
    cursor = conn.cursor()

    attempt_id = f"qa-{uuid.uuid4().hex[:12]}"
    score_pct = (req.correct_answers / max(1, req.total_questions)) * 100.0

    # 1. Insert quiz attempt
    cursor.execute("""
        INSERT INTO quiz_attempts (
            id, student_id, subject_id, topic, difficulty_level,
            total_questions, correct_answers, score_percentage, xp_earned,
            time_taken_seconds, is_offline_synced, client_uuid
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, 0, ?)
    """, (
        attempt_id,
        req.student_id,
        req.subject_id,
        req.topic,
        req.difficulty_level,
        req.total_questions,
        req.correct_answers,
        score_pct,
        req.time_taken_seconds,
        req.client_uuid
    ))

    # 2. Insert granular responses
    for r in req.responses:
        cursor.execute("""
            INSERT INTO student_responses (
                id, attempt_id, student_id, question_id, topic,
                selected_option, is_correct, response_time_seconds
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            f"sr-{uuid.uuid4().hex[:12]}",
            attempt_id,
            req.student_id,
            r.question_id,
            r.topic,
            r.selected_option,
            1 if r.is_correct else 0,
            r.response_time_seconds
        ))

    conn.commit()

    # 3. Update Knowledge Tracing States
    resp_dicts = [r.dict() for r in req.responses]
    updated_mastery_list = kt_engine.process_quiz_submission(conn, req.student_id, resp_dicts)

    # 4. Award XP and check achievements
    gam_res = gamification_engine.process_student_gamification(
        conn, req.student_id, req.correct_answers, req.total_questions
    )

    # Update attempt with final xp_earned
    cursor.execute("UPDATE quiz_attempts SET xp_earned = ? WHERE id = ?", (gam_res["xp_earned"], attempt_id))
    conn.commit()

    # 5. Refresh Adaptive Learning Recommendations
    new_recommendations = recommendation_engine.generate_recommendations_for_student(conn, req.student_id)

    conn.close()

    return {
        "status": "success",
        "attempt_id": attempt_id,
        "score_percentage": round(score_pct, 1),
        "correct_answers": req.correct_answers,
        "total_questions": req.total_questions,
        "xp_earned": gam_res["xp_earned"],
        "current_xp": gam_res["current_xp"],
        "current_level": gam_res["current_level"],
        "streak_days": gam_res["streak_days"],
        "newly_unlocked_badges": gam_res["newly_unlocked_badges"],
        "updated_mastery": updated_mastery_list,
        "adaptive_recommendations": new_recommendations
    }

@router.get("/history/{student_id}")
def get_quiz_history(student_id: str, limit: int = 15):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT q.*, s.name as subject_name, s.icon as subject_icon
        FROM quiz_attempts q
        JOIN subjects s ON q.subject_id = s.id
        WHERE q.student_id = ?
        ORDER BY q.created_at DESC
        LIMIT ?
    """, (student_id, limit))
    rows = cursor.fetchall()
    conn.close()
    return [dict(r) for r in rows]
