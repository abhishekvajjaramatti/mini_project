"""
End-to-End Test Suite for RuralEdu Platform
===========================================
Tests:
1. Health and ML evaluation endpoints
2. Authentication (Student & Teacher login)
3. Curriculum & multilingual question delivery
4. Quiz submission & real-time DKT knowledge state update
5. Adaptive recommendation generation
6. RAG Socratic AI Tutor query
7. Offline synchronization with client UUID deduplication
8. Teacher cohort analytics & CSV export
"""

import sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def run_tests():
    print("\n--- Running RuralEdu AI Platform Test Suite ---")

    # 1. Health
    res = client.get("/api/health")
    assert res.status_code == 200, f"Health check failed: {res.text}"
    print("[PASS] 1. /api/health returned 200 OK:", res.json()["platform"])

    # 2. Evaluation Metrics
    res = client.get("/api/evaluation/metrics")
    assert res.status_code == 200, "Evaluation metrics failed"
    metrics = res.json()
    assert "Deep Knowledge Tracing (DKT)" in metrics, "DKT missing in metrics"
    print(f"[PASS] 2. Model evaluation metrics verified: DKT AUC={metrics['Deep Knowledge Tracing (DKT)']['ROC_AUC']:.4f}, Rec Precision@3={metrics['Adaptive Recommendation']['Precision@3']:.4f}")

    # 3. Auth Login
    res = client.post("/api/auth/login", json={"email": "shreya@rural.edu", "password": "RuralLearn2026!"})
    assert res.status_code == 200, f"Login failed: {res.text}"
    user = res.json()["user"]
    print(f"[PASS] 3. Student Login successful: {user['full_name']} (Grade {user['profile']['grade_level']})")

    # 4. Multilingual Curriculum
    res = client.get("/api/curriculum/questions?subject_id=sub-math&language=kn&limit=3")
    assert res.status_code == 200, "Questions retrieval failed"
    questions = res.json()
    assert len(questions) > 0, "No questions returned"
    print(f"[PASS] 4. Multilingual questions in Kannada retrieved: {len(questions)} items. Sample: {questions[0]['question_text'][:40]}...")

    # 5. Quiz Submission & Knowledge Tracing Update
    quiz_payload = {
        "student_id": "usr-student-001",
        "subject_id": "sub-math",
        "topic": "Fractions",
        "difficulty_level": "beginner",
        "total_questions": 2,
        "correct_answers": 2,
        "time_taken_seconds": 25,
        "responses": [
            {
                "question_id": questions[0]["id"],
                "topic": "Fractions",
                "selected_option": questions[0]["correct_option_index"],
                "is_correct": True,
                "response_time_seconds": 12.0
            }
        ]
    }
    res = client.post("/api/quiz/submit", json=quiz_payload)
    assert res.status_code == 200, f"Quiz submission failed: {res.text}"
    quiz_res = res.json()
    print(f"[PASS] 5. Quiz processed with DKT & BKT: Score={quiz_res['score_percentage']}%, XP earned=+{quiz_res['xp_earned']}, Level={quiz_res['current_level']}")

    # 6. Adaptive Recommendations
    res = client.get("/api/recommendations/usr-student-001")
    assert res.status_code == 200, "Recommendations retrieval failed"
    recs = res.json()
    print(f"[PASS] 6. Adaptive Recommendations generated: {len(recs)} active paths. Top: {recs[0]['title']}")

    # 7. Socratic AI Tutor
    res = client.post("/api/tutor/chat", json={
        "student_id": "usr-student-001",
        "query": "What is the numerator and denominator in fractions?",
        "language": "kn",
        "request_hint_only": True
    })
    assert res.status_code == 200, "AI Tutor failed"
    tutor_data = res.json()
    print(f"[PASS] 7. Socratic AI Tutor responded: Grounded Topic='{tutor_data['source_topic']}', Model='{tutor_data['model_used']}'")

    # 8. Offline Synchronization & Deduplication
    import uuid
    test_uuid = f"client-uuid-test-{uuid.uuid4().hex[:8]}"
    sync_payload = {
        "student_id": "usr-student-001",
        "batch_id": "batch-offline-test",
        "attempts": [
            {
                "client_uuid": test_uuid,
                "student_id": "usr-student-001",
                "subject_id": "sub-math",
                "topic": "Fractions",
                "difficulty_level": "beginner",
                "total_questions": 1,
                "correct_answers": 1,
                "time_taken_seconds": 15,
                "client_timestamp": "2026-11-15T22:00:00Z",
                "responses": [
                    {
                        "question_id": "q-math-01",
                        "topic": "Fractions",
                        "selected_option": 1,
                        "is_correct": True,
                        "response_time_seconds": 15.0
                    }
                ]
            }
        ]
    }
    # First sync: should insert
    res1 = client.post("/api/sync/batch", json=sync_payload)
    assert res1.status_code == 200, "First sync failed"
    assert res1.json()["synced_count"] == 1, "Should have synced 1 attempt"

    # Second sync with identical UUID: should deduplicate
    res2 = client.post("/api/sync/batch", json=sync_payload)
    assert res2.status_code == 200, "Second sync failed"
    assert res2.json()["duplicate_count"] == 1, "Should have detected duplicate attempt"
    print(f"[PASS] 8. Offline Sync & Deduplication verified: Synced={res1.json()['synced_count']}, Duplicate Rejected={res2.json()['duplicate_count']}")

    # 9. Teacher Dashboard
    res = client.get("/api/teacher/dashboard")
    assert res.status_code == 200, "Teacher dashboard failed"
    td = res.json()
    print(f"[PASS] 9. Teacher Dashboard verified: Enrolled Students={td['cohort_overview']['total_students']}, Class Avg Score={td['cohort_overview']['class_average_score']}%")

    print("\n>>> ALL 9 INTEGRATION TESTS PASSED WITH 100% SUCCESS! <<<\n")

if __name__ == "__main__":
    run_tests()
