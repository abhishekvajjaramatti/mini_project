"""
Adaptive Learning Recommendation Engine
=======================================
Dynamically generates personalized learning paths based on:
1. Deep Knowledge Tracing mastery levels
2. Weak-topic identification (< 0.55 mastery)
3. Quiz response history and error patterns
4. Curriculum difficulty progression:
   - Mastery < 0.55  -> Beginner foundational lesson & remedial practice
   - 0.55 <= M < 0.8 -> Intermediate reinforcement problem set
   - Mastery >= 0.80 -> Advanced mastery challenge
"""

import os
import json
import sqlite3

class AdaptiveRecommendationEngine:
    def __init__(self):
        pass

    def generate_recommendations_for_student(self, conn, student_id: str):
        """
        Reads latest knowledge_mastery records for student and updates
        learning_recommendations table.
        """
        cursor = conn.cursor()

        # Fetch student's knowledge mastery
        cursor.execute("""
            SELECT subject_id, topic, mastery_score, weak_topic_flag, total_attempts
            FROM knowledge_mastery
            WHERE student_id = ?
            ORDER BY mastery_score ASC
        """, (student_id,))
        records = cursor.fetchall()

        if not records:
            # If no records exist, recommend foundational beginner topics
            default_recommendations = [
                ("sub-math", "Fractions", "beginner", "remedial", "Mastering Parts of a Whole", "Let's build a strong foundation in Fractions using rural real-world examples!"),
                ("sub-sci", "Photosynthesis", "beginner", "remedial", "How Green Plants Make Food", "Discover how solar light powers crops and village greenery!"),
                ("sub-eng", "Parts of Speech", "beginner", "remedial", "Nouns and Verbs in Action", "Learn the essential building blocks for confident English speaking.")
            ]
            for s_sub, s_top, s_diff, s_type, s_title, s_reason in default_recommendations:
                cursor.execute("""
                    INSERT OR REPLACE INTO learning_recommendations
                    (id, student_id, subject_id, topic, recommended_difficulty, recommendation_type, title, reason, priority_score, is_completed)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
                """, (
                    f"rec-{student_id}-{s_top}",
                    student_id,
                    s_sub,
                    s_top,
                    s_diff,
                    s_type,
                    s_title,
                    s_reason,
                    1
                ))
            conn.commit()
            return self.get_active_recommendations(conn, student_id)

        # Clear existing uncompleted recommendations to keep fresh
        cursor.execute("""
            DELETE FROM learning_recommendations
            WHERE student_id = ? AND is_completed = 0
        """, (student_id,))

        priority = 1
        for rec in records:
            subject_id = rec["subject_id"]
            topic = rec["topic"]
            score = rec["mastery_score"]
            is_weak = bool(rec["weak_topic_flag"])

            if score < 0.55 or is_weak:
                diff = "beginner"
                rec_type = "remedial"
                title = f"Foundational Practice: {topic}"
                reason = f"Your mastery is {int(score * 100)}%. Reviewing basic concepts and guided examples will strengthen your confidence."
                p_score = priority
                priority += 1
            elif score < 0.80:
                diff = "intermediate"
                rec_type = "concept_reinforcement"
                title = f"Skill Builder: {topic}"
                reason = f"Great progress! You are at {int(score * 100)}% mastery. Intermediate problem sets will help you achieve full mastery."
                p_score = priority + 5
            else:
                diff = "advanced"
                rec_type = "mastery_challenge"
                title = f"Expert Quest: {topic}"
                reason = f"Master level reached ({int(score * 100)}%)! Take on advanced challenge questions to earn bonus XP."
                p_score = priority + 10

            # Find matching lesson
            cursor.execute("""
                SELECT id FROM lessons 
                WHERE topic = ? AND difficulty_level = ?
                LIMIT 1
            """, (topic, diff))
            lesson_row = cursor.fetchone()
            lesson_id = lesson_row["id"] if lesson_row else None

            cursor.execute("""
                INSERT INTO learning_recommendations (
                    id, student_id, subject_id, topic, recommended_difficulty,
                    recommendation_type, title, reason, lesson_id, priority_score, is_completed
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0)
            """, (
                f"rec-{student_id}-{topic}-{diff}",
                student_id,
                subject_id,
                topic,
                diff,
                rec_type,
                title,
                reason,
                lesson_id,
                p_score
            ))

        conn.commit()
        return self.get_active_recommendations(conn, student_id)

    def get_active_recommendations(self, conn, student_id: str):
        cursor = conn.cursor()
        cursor.execute("""
            SELECT r.*, s.name as subject_name, s.icon as subject_icon
            FROM learning_recommendations r
            JOIN subjects s ON r.subject_id = s.id
            WHERE r.student_id = ? AND r.is_completed = 0
            ORDER BY r.priority_score ASC
            LIMIT 5
        """, (student_id,))
        rows = cursor.fetchall()
        return [dict(r) for r in rows]

recommendation_engine = AdaptiveRecommendationEngine()
