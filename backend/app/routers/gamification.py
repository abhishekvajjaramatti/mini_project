"""
Gamification Router
===================
Serves student leaderboards, unlocked badges, and XP audit logs.
"""

from fastapi import APIRouter
from app.database import get_db_connection
from app.services.gamification_service import gamification_engine

router = APIRouter(prefix="/api/gamification", tags=["Gamification"])

@router.get("/leaderboard")
def get_leaderboard(limit: int = 15):
    conn = get_db_connection()
    board = gamification_engine.get_leaderboard(conn, limit)
    conn.close()
    return board

@router.get("/badges/{student_id}")
def get_student_badges(student_id: str):
    conn = get_db_connection()
    cursor = conn.cursor()

    # All badges
    cursor.execute("SELECT * FROM achievements")
    all_achievements = [dict(r) for r in cursor.fetchall()]

    # Unlocked by student
    cursor.execute("SELECT achievement_id, unlocked_at FROM student_achievements WHERE student_id = ?", (student_id,))
    unlocked_map = {r["achievement_id"]: r["unlocked_at"] for r in cursor.fetchall()}

    conn.close()

    result = []
    for ach in all_achievements:
        is_unlocked = ach["id"] in unlocked_map
        result.append({
            **ach,
            "is_unlocked": is_unlocked,
            "unlocked_at": unlocked_map.get(ach["id"])
        })
    return result

@router.get("/xp-history/{student_id}")
def get_xp_history(student_id: str, limit: int = 20):
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        SELECT * FROM xp_transactions
        WHERE student_id = ?
        ORDER BY created_at DESC
        LIMIT ?
    """, (student_id, limit))
    rows = cursor.fetchall()
    conn.close()
    return [dict(r) for r in rows]
