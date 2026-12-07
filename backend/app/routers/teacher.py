"""
Teacher Monitoring & Analytics Dashboard Router
===============================================
Delivers:
- Cohort learning analytics
- Topic-wise mastery heatmaps
- Weak-topic early warning detection
- Student-by-student comparisons
- Downloadable CSV / JSON academic reports
"""

import io
import csv
from fastapi import APIRouter, Response
from typing import Optional

from app.database import get_db_connection

router = APIRouter(prefix="/api/teacher", tags=["Teacher Analytics"])

@router.get("/dashboard")
def get_teacher_dashboard():
    conn = get_db_connection()
    cursor = conn.cursor()

    # 1. High-level cohort metrics
    cursor.execute("SELECT COUNT(*) as total_students, AVG(current_xp) as avg_xp, AVG(streak_days) as avg_streak FROM student_profiles")
    cohort_stats = cursor.fetchone()

    cursor.execute("SELECT COUNT(*) as total_quizzes, AVG(score_percentage) as avg_score FROM quiz_attempts")
    quiz_stats = cursor.fetchone()

    # 2. Topic-wise mastery overview across class
    cursor.execute("""
        SELECT topic, subject_id,
               AVG(mastery_score) as avg_mastery,
               COUNT(student_id) as student_count,
               SUM(CASE WHEN weak_topic_flag = 1 THEN 1 ELSE 0 END) as weak_students_count
        FROM knowledge_mastery
        GROUP BY topic, subject_id
        ORDER BY avg_mastery ASC
    """)
    topic_mastery = [dict(r) for r in cursor.fetchall()]

    # 3. Weak topics alerting (Average mastery < 0.55)
    weak_topics = [t for t in topic_mastery if (t.get("avg_mastery") or 0.0) < 0.55]

    # 4. Student cohort roster
    cursor.execute("""
        SELECT u.id, u.full_name, u.avatar_url, p.grade_level, p.preferred_language,
               p.current_xp, p.current_level, p.streak_days, p.total_quizzes_completed,
               (SELECT AVG(mastery_score) FROM knowledge_mastery WHERE student_id = u.id) as overall_mastery
        FROM users u
        JOIN student_profiles p ON u.id = p.user_id
        ORDER BY p.current_xp DESC
    """)
    students_roster = [dict(r) for r in cursor.fetchall()]

    conn.close()

    return {
        "cohort_overview": {
            "total_students": cohort_stats["total_students"] or 0,
            "average_xp": round(cohort_stats["avg_xp"] or 0, 1),
            "average_streak": round(cohort_stats["avg_streak"] or 0, 1),
            "total_quizzes_completed": quiz_stats["total_quizzes"] or 0,
            "class_average_score": round(quiz_stats["avg_score"] or 0, 1)
        },
        "weak_topic_alerts": weak_topics,
        "topic_mastery_heatmap": topic_mastery,
        "students_roster": students_roster
    }

@router.get("/student/{student_id}")
def get_student_detail(student_id: str):
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT u.id, u.full_name, u.email, u.avatar_url, p.*
        FROM users u
        JOIN student_profiles p ON u.id = p.user_id
        WHERE u.id = ?
    """, (student_id,))
    user = cursor.fetchone()

    cursor.execute("""
        SELECT * FROM knowledge_mastery
        WHERE student_id = ?
        ORDER BY mastery_score ASC
    """, (student_id,))
    mastery = [dict(r) for r in cursor.fetchall()]

    cursor.execute("""
        SELECT q.*, s.name as subject_name
        FROM quiz_attempts q
        JOIN subjects s ON q.subject_id = s.id
        WHERE q.student_id = ?
        ORDER BY q.created_at DESC
        LIMIT 10
    """, (student_id,))
    attempts = [dict(r) for r in cursor.fetchall()]

    conn.close()

    return {
        "student": dict(user) if user else None,
        "knowledge_mastery": mastery,
        "recent_quizzes": attempts
    }

@router.get("/export-report")
def export_class_report(format: str = "csv"):
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        SELECT u.id, u.full_name, u.email, p.grade_level, p.preferred_language,
               p.current_xp, p.current_level, p.streak_days, p.total_quizzes_completed,
               ROUND((SELECT AVG(mastery_score) FROM knowledge_mastery WHERE student_id = u.id) * 100, 1) as overall_mastery_pct
        FROM users u
        JOIN student_profiles p ON u.id = p.user_id
        ORDER BY p.current_xp DESC
    """)
    rows = cursor.fetchall()
    conn.close()

    output = io.StringIO()
    writer = csv.writer(output)
    writer.writerow([
        "Student ID", "Full Name", "Email", "Grade", "Preferred Language",
        "Current XP", "Level", "Streak Days", "Total Quizzes", "Overall Mastery %"
    ])
    for r in rows:
        writer.writerow([
            r["id"], r["full_name"], r["email"], r["grade_level"], r["preferred_language"],
            r["current_xp"], r["current_level"], r["streak_days"], r["total_quizzes_completed"],
            r["overall_mastery_pct"]
        ])

    csv_data = output.getvalue()
    return Response(
        content=csv_data,
        media_type="text/csv",
        headers={"Content-Disposition": "attachment; filename=rural_class_mastery_report.csv"}
    )
