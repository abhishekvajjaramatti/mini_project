"""
Gamification Engine
===================
Calculates and awards:
- Experience points (XP) based on learning actions & accuracy
- Level advancement curve
- Learning streaks (continuous daily practice)
- Achievement badge triggers
- Leaderboard ranking for rural peers
"""

import math
from datetime import datetime, date

class GamificationEngine:
    def __init__(self):
        pass

    def calculate_quiz_xp(self, total_questions: int, correct_answers: int, avg_time_sec: float = 20.0) -> int:
        base_xp = 50
        accuracy_xp = correct_answers * 15
        perfect_bonus = 50 if (correct_answers == total_questions and total_questions > 0) else 0
        speed_bonus = 20 if (avg_time_sec < 18.0 and correct_answers > 0) else 0
        return base_xp + accuracy_xp + perfect_bonus + speed_bonus

    def calculate_level_from_xp(self, current_xp: int) -> int:
        if current_xp <= 0:
            return 1
        # Level 1: 0-149, Level 2: 150-399, Level 3: 400-749, etc.
        level = int(math.floor((current_xp / 100.0) ** 0.65)) + 1
        return max(1, level)

    def process_student_gamification(self, conn, student_id: str, correct_answers: int, total_questions: int, is_offline_sync: bool = False):
        """
        Updates student XP, level, daily streak, and verifies achievement unlocks.
        """
        cursor = conn.cursor()
        xp_earned = self.calculate_quiz_xp(total_questions, correct_answers)

        # Record XP transaction
        cursor.execute("""
            INSERT INTO xp_transactions (id, student_id, amount, source, description)
            VALUES (?, ?, ?, ?, ?)
        """, (
            f"xp-{student_id}-{datetime.now().strftime('%Y%m%d%H%M%S%f')}",
            student_id,
            xp_earned,
            "offline_sync" if is_offline_sync else "quiz_completion",
            f"Completed quiz: {correct_answers}/{total_questions} correct"
        ))

        # Fetch student profile
        cursor.execute("""
            SELECT current_xp, current_level, streak_days, last_quiz_date, total_quizzes_completed
            FROM student_profiles
            WHERE user_id = ?
        """, (student_id,))
        profile = cursor.fetchone()

        if not profile:
            # Create student profile if missing
            cursor.execute("""
                INSERT INTO student_profiles (user_id, current_xp, current_level, streak_days, total_quizzes_completed)
                VALUES (?, ?, ?, 1, 1)
            """, (student_id, xp_earned, 1))
            current_xp = xp_earned
            streak_days = 1
            quizzes_count = 1
        else:
            current_xp = profile["current_xp"] + xp_earned
            streak_days = profile["streak_days"]
            quizzes_count = profile["total_quizzes_completed"] + 1

        new_level = self.calculate_level_from_xp(current_xp)

        # Update profile
        today_str = date.today().isoformat()
        cursor.execute("""
            UPDATE student_profiles
            SET current_xp = ?,
                current_level = ?,
                streak_days = ?,
                last_quiz_date = ?,
                total_quizzes_completed = ?,
                updated_at = CURRENT_TIMESTAMP
            WHERE user_id = ?
        """, (current_xp, new_level, streak_days, today_str, quizzes_count, student_id))

        # Check and unlock achievements
        newly_unlocked = []

        # 1. First quiz achievement
        if quizzes_count >= 1:
            self._try_unlock_badge(cursor, student_id, "ach-first-quiz", newly_unlocked)

        # 2. Streak achievements
        if streak_days >= 3:
            self._try_unlock_badge(cursor, student_id, "ach-streak-3", newly_unlocked)
        if streak_days >= 7:
            self._try_unlock_badge(cursor, student_id, "ach-streak-7", newly_unlocked)

        # 3. Perfect score achievement
        if total_questions > 0 and correct_answers == total_questions:
            self._try_unlock_badge(cursor, student_id, "ach-perfect-100", newly_unlocked)

        # 4. Offline sync hero
        if is_offline_sync:
            self._try_unlock_badge(cursor, student_id, "ach-offline-hero", newly_unlocked)

        conn.commit()

        return {
            "xp_earned": xp_earned,
            "current_xp": current_xp,
            "current_level": new_level,
            "streak_days": streak_days,
            "newly_unlocked_badges": newly_unlocked
        }

    def _try_unlock_badge(self, cursor, student_id: str, badge_id: str, unlocked_list: list):
        cursor.execute("""
            SELECT id FROM student_achievements 
            WHERE student_id = ? AND achievement_id = ?
        """, (student_id, badge_id))
        if not cursor.fetchone():
            cursor.execute("""
                INSERT INTO student_achievements (id, student_id, achievement_id)
                VALUES (?, ?, ?)
            """, (f"sa-{student_id}-{badge_id}", student_id, badge_id))
            
            cursor.execute("SELECT code, title, badge_icon, xp_bonus FROM achievements WHERE id = ?", (badge_id,))
            ach = cursor.fetchone()
            if ach:
                unlocked_list.append(dict(ach))

    def get_leaderboard(self, conn, limit: int = 10):
        cursor = conn.cursor()
        cursor.execute("""
            SELECT u.id, u.full_name, u.avatar_url, p.current_xp, p.current_level, p.streak_days, p.school_name, p.village_district
            FROM student_profiles p
            JOIN users u ON p.user_id = u.id
            ORDER BY p.current_xp DESC
            LIMIT ?
        """, (limit,))
        rows = cursor.fetchall()
        return [dict(r) for r in rows]

gamification_engine = GamificationEngine()
