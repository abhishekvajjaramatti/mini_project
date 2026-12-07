"""
Offline Synchronization Engine
==============================
Handles offline-first synchronization from PWA client IndexedDB:
1. Deduplication using client_uuid
2. Chronological sequence replay for DKT knowledge tracing
3. XP and achievement reconciliation
4. Audit logging in offline_sync_records
"""

import json
from datetime import datetime
from typing import List, Dict, Any

from app.services.kt_service import kt_engine
from app.services.gamification_service import gamification_engine
from app.services.recommendation_service import recommendation_engine

class OfflineSyncEngine:
    def __init__(self):
        pass

    def process_sync_batch(self, conn, student_id: str, batch_id: str, attempts: List[Dict[str, Any]]) -> Dict[str, Any]:
        cursor = conn.cursor()
        synced_count = 0
        duplicate_count = 0
        total_xp_awarded = 0
        all_unlocked_badges = []

        # Sort attempts by client timestamp to ensure chronological order
        attempts_sorted = sorted(attempts, key=lambda a: a.get("client_timestamp", ""))

        for att in attempts_sorted:
            client_uuid = att.get("client_uuid")
            if not client_uuid:
                continue

            # 1. Deduplication check
            cursor.execute("SELECT id FROM quiz_attempts WHERE client_uuid = ?", (client_uuid,))
            if cursor.fetchone():
                duplicate_count += 1
                continue

            # 2. Insert quiz attempt
            attempt_id = f"qa-sync-{client_uuid}"
            total_q = att.get("total_questions", 0)
            corr_a = att.get("correct_answers", 0)
            score_pct = (corr_a / total_q * 100.0) if total_q > 0 else 0.0
            time_sec = att.get("time_taken_seconds", 30)

            cursor.execute("""
                INSERT INTO quiz_attempts (
                    id, student_id, subject_id, topic, difficulty_level,
                    total_questions, correct_answers, score_percentage, xp_earned,
                    time_taken_seconds, is_offline_synced, client_uuid, created_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
            """, (
                attempt_id,
                student_id,
                att.get("subject_id", "sub-math"),
                att.get("topic", "General"),
                att.get("difficulty_level", "beginner"),
                total_q,
                corr_a,
                score_pct,
                0, # updated below
                time_sec,
                client_uuid,
                att.get("client_timestamp", datetime.now().isoformat())
            ))

            # 3. Insert responses
            responses = att.get("responses", [])
            for r in responses:
                resp_id = f"sr-{client_uuid}-{r.get('question_id', 'q')}"
                cursor.execute("""
                    INSERT INTO student_responses (
                        id, attempt_id, student_id, question_id, topic,
                        selected_option, is_correct, response_time_seconds, created_at
                    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """, (
                    resp_id,
                    attempt_id,
                    student_id,
                    r.get("question_id"),
                    r.get("topic", att.get("topic", "General")),
                    r.get("selected_option", 0),
                    1 if r.get("is_correct") else 0,
                    r.get("response_time_seconds", 5.0),
                    att.get("client_timestamp", datetime.now().isoformat())
                ))

            # 4. Update Knowledge Tracing states
            kt_engine.process_quiz_submission(conn, student_id, responses)

            # 5. Process Gamification & XP
            gam_res = gamification_engine.process_student_gamification(
                conn, student_id, corr_a, total_q, is_offline_sync=True
            )
            total_xp_awarded += gam_res["xp_earned"]
            all_unlocked_badges.extend(gam_res.get("newly_unlocked_badges", []))

            # Update xp_earned in quiz_attempts record
            cursor.execute("UPDATE quiz_attempts SET xp_earned = ? WHERE id = ?", (gam_res["xp_earned"], attempt_id))
            synced_count += 1

        # 6. Re-generate adaptive recommendations
        recommendation_engine.generate_recommendations_for_student(conn, student_id)

        # 7. Record sync batch log
        sync_record_id = f"sync-{batch_id}-{datetime.now().strftime('%Y%m%d%H%M%S%f')}"
        details_json = json.dumps({
            "synced_count": synced_count,
            "duplicate_count": duplicate_count,
            "total_xp_awarded": total_xp_awarded,
            "timestamp": datetime.now().isoformat()
        })
        cursor.execute("""
            INSERT INTO offline_sync_records (
                id, sync_batch_id, student_id, records_count, status, details, synced_at
            ) VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
        """, (
            sync_record_id,
            batch_id,
            student_id,
            synced_count,
            "synced" if duplicate_count == 0 else "conflict_resolved",
            details_json
        ))

        conn.commit()

        return {
            "status": "success",
            "batch_id": batch_id,
            "synced_count": synced_count,
            "duplicate_count": duplicate_count,
            "total_xp_awarded": total_xp_awarded,
            "unlocked_badges": all_unlocked_badges
        }

sync_engine = OfflineSyncEngine()
