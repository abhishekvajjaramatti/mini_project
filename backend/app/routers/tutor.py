"""
RAG AI Tutor Router
===================
Handles interactive student doubt solving and Socratic hint guidance.
"""

import uuid
import json
from fastapi import APIRouter
from pydantic import BaseModel
from typing import Optional

from app.database import get_db_connection
from app.services.rag_tutor_service import rag_tutor

router = APIRouter(prefix="/api/tutor", tags=["AI Tutor"])

class TutorChatRequest(BaseModel):
    student_id: str = "guest"
    query: str
    language: str = "en"
    request_hint_only: bool = False

@router.post("/chat")
def tutor_chat(req: TutorChatRequest):
    result = rag_tutor.generate_response(
        query=req.query,
        student_id=req.student_id,
        language=req.language,
        request_hint_only=req.request_hint_only
    )

    # Log interaction in database
    conn = get_db_connection()
    cursor = conn.cursor()
    conv_id = f"tutor-{uuid.uuid4().hex[:12]}"
    cursor.execute("""
        INSERT INTO ai_tutor_conversations (
            id, student_id, question_text, language, retrieved_chunks,
            ai_response, socratic_hint, confidence_score
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    """, (
        conv_id,
        req.student_id,
        req.query,
        req.language,
        json.dumps([result.get("grounded_chunk_id")]),
        result["response"],
        result.get("rural_analogy"),
        result.get("confidence_score", 0.95)
    ))
    conn.commit()
    conn.close()

    result["conversation_id"] = conv_id
    return result

@router.get("/conversations/{student_id}")
def get_conversations(student_id: str, limit: int = 10):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT * FROM ai_tutor_conversations
        WHERE student_id = ?
        ORDER BY created_at DESC
        LIMIT ?
    """, (student_id, limit))
    rows = cursor.fetchall()
    conn.close()
    return [dict(r) for r in rows]
