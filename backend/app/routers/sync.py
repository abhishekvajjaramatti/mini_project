"""
Offline Synchronization Router
==============================
Provides endpoint for PWA client to batch-upload offline quiz attempts.
"""

from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Dict, Any

from app.database import get_db_connection
from app.services.sync_service import sync_engine

router = APIRouter(prefix="/api/sync", tags=["Offline Sync"])

class SyncBatchRequest(BaseModel):
    student_id: str
    batch_id: str
    attempts: List[Dict[str, Any]]

@router.post("/batch")
def sync_batch(req: SyncBatchRequest):
    conn = get_db_connection()
    result = sync_engine.process_sync_batch(conn, req.student_id, req.batch_id, req.attempts)
    conn.close()
    return result

@router.get("/history/{student_id}")
def get_sync_history(student_id: str):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT * FROM offline_sync_records
        WHERE student_id = ?
        ORDER BY synced_at DESC
        LIMIT 20
    """, (student_id,))
    rows = cursor.fetchall()
    conn.close()
    return [dict(r) for r in rows]
