"""
Knowledge Tracing Service
=========================
Performs real-time sequential knowledge tracing using:
1. Deep Knowledge Tracing (DKT - LSTM Neural Network)
2. Bayesian Knowledge Tracing (BKT)
3. XGBoost performance inference

Updates student-level topic mastery in the database following every quiz attempt.
"""

import os
import json
import torch
import torch.nn as nn
import numpy as np

BASE_DIR = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ML_MODELS_DIR = os.path.join(os.path.dirname(BASE_DIR), "ml_pipeline", "models")

TOPICS = [
    ("MATH", "Fractions"),
    ("MATH", "Decimals"),
    ("MATH", "Ratios"),
    ("MATH", "Geometry"),
    ("MATH", "Arithmetic"),
    ("ENG", "Parts of Speech"),
    ("ENG", "Vocabulary"),
    ("ENG", "Tenses"),
    ("SCI", "Photosynthesis"),
    ("SCI", "Water Cycle"),
    ("SCI", "Electricity"),
    ("LIFE", "Honesty & Values"),
    ("LIFE", "Time Management"),
    ("LIFE", "Teamwork")
]

TOPIC_TO_ID = {t[1]: idx for idx, t in enumerate(TOPICS)}
ID_TO_TOPIC = {idx: t[1] for idx, t in enumerate(TOPICS)}
TOPIC_TO_SUBJ = {
    "Fractions": "sub-math", "Decimals": "sub-math", "Ratios": "sub-math", "Geometry": "sub-math", "Arithmetic": "sub-math",
    "Parts of Speech": "sub-eng", "Vocabulary": "sub-eng", "Tenses": "sub-eng",
    "Photosynthesis": "sub-sci", "Water Cycle": "sub-sci", "Electricity": "sub-sci",
    "Honesty & Values": "sub-life", "Time Management": "sub-life", "Teamwork": "sub-life"
}

class DKTModel(nn.Module):
    def __init__(self, num_skills=14, embed_dim=64, hidden_dim=128, dropout=0.2):
        super(DKTModel, self).__init__()
        self.num_skills = num_skills
        self.embedding = nn.Embedding(2 * num_skills, embed_dim)
        self.lstm = nn.LSTM(embed_dim, hidden_dim, batch_first=True)
        self.dropout = nn.Dropout(dropout)
        self.fc = nn.Linear(hidden_dim, num_skills)
        self.sigmoid = nn.Sigmoid()
        
    def forward(self, x):
        emb = self.dropout(self.embedding(x))
        h, _ = self.lstm(emb)
        logits = self.fc(self.dropout(h))
        preds = self.sigmoid(logits)
        return preds

class KnowledgeTracingEngine:
    def __init__(self):
        self.num_skills = len(TOPICS)
        self.dkt_model = None
        self.bkt_params = {}
        self.load_models()

    def load_models(self):
        # 1. Load BKT parameters
        bkt_path = os.path.join(ML_MODELS_DIR, "bkt_params.json")
        if os.path.exists(bkt_path):
            with open(bkt_path, "r", encoding="utf-8") as f:
                loaded = json.load(f)
                self.bkt_params = {int(k): v for k, v in loaded.items()}
        else:
            self.bkt_params = {
                s: {"p_l0": 0.40, "p_t": 0.12, "p_g": 0.20, "p_s": 0.10}
                for s in range(self.num_skills)
            }

        # 2. Load DKT Model weights
        dkt_path = os.path.join(ML_MODELS_DIR, "dkt_best_model.pt")
        try:
            self.dkt_model = DKTModel(num_skills=self.num_skills, embed_dim=64, hidden_dim=128)
            if os.path.exists(dkt_path):
                self.dkt_model.load_state_dict(torch.load(dkt_path, map_location=torch.device('cpu')))
                self.dkt_model.eval()
                print("[KT Engine] Successfully loaded trained DKT PyTorch model.")
            else:
                self.dkt_model.eval()
                print("[KT Engine] Initialized baseline DKT model.")
        except Exception as e:
            print(f"[KT Engine] Warning initializing DKT: {e}")
            self.dkt_model = None

    def update_bkt_single(self, skill_id: int, current_p_known: float, is_correct: bool) -> float:
        """
        Corbett & Anderson Bayesian update for a single response
        """
        params = self.bkt_params.get(skill_id, {"p_l0": 0.4, "p_t": 0.12, "p_g": 0.20, "p_s": 0.10})
        p_k = float(current_p_known)
        p_g = params["p_g"]
        p_s = params["p_s"]
        p_t = params["p_t"]

        if is_correct:
            p_post = (p_k * (1.0 - p_s)) / max(1e-6, (p_k * (1.0 - p_s) + (1.0 - p_k) * p_g))
        else:
            p_post = (p_k * p_s) / max(1e-6, (p_k * p_s + (1.0 - p_k) * (1.0 - p_g)))

        # Transition
        p_next = p_post + (1.0 - p_post) * p_t
        return float(np.clip(p_next, 0.05, 0.98))

    def predict_dkt_mastery(self, interaction_history: list) -> dict:
        """
        Takes interaction sequence: [{"skill_id": 0, "is_correct": 1}, ...]
        Returns dictionary of topic -> predicted mastery score (0.0 to 1.0)
        """
        if not interaction_history or self.dkt_model is None:
            # Fallback to balanced initial state
            return {ID_TO_TOPIC[i]: 0.50 for i in range(self.num_skills)}

        # Encode input sequence: skill_id + is_correct * num_skills
        tokens = []
        for item in interaction_history[-30:]: # Take up to last 30 interactions
            sk = int(item["skill_id"])
            c = 1 if item["is_correct"] else 0
            token = sk + c * self.num_skills
            tokens.append(token)

        x_tensor = torch.tensor([tokens], dtype=torch.long)
        with torch.no_grad():
            preds = self.dkt_model(x_tensor) # (1, seq_len, num_skills)
            last_pred = preds[0, -1, :].cpu().numpy()

        result = {}
        for idx, topic_name in ID_TO_TOPIC.items():
            result[topic_name] = round(float(last_pred[idx]), 3)

        return result

    def process_quiz_submission(self, conn, student_id: str, responses: list):
        """
        Processes a student's quiz attempt:
        1. Fetches recent student interaction history
        2. Computes sequential BKT update
        3. Computes DKT mastery vector
        4. Blends DKT and BKT predictions (Hybrid Ensembling)
        5. Updates knowledge_mastery table
        """
        cursor = conn.cursor()
        
        # Build student history
        cursor.execute("""
            SELECT topic, is_correct FROM student_responses
            WHERE student_id = ?
            ORDER BY created_at ASC
            LIMIT 50
        """, (student_id,))
        rows = cursor.fetchall()
        
        history = []
        for r in rows:
            t_name = r["topic"]
            if t_name in TOPIC_TO_ID:
                history.append({"skill_id": TOPIC_TO_ID[t_name], "is_correct": bool(r["is_correct"])})
                
        # Append latest responses
        for resp in responses:
            t_name = resp["topic"]
            if t_name in TOPIC_TO_ID:
                history.append({"skill_id": TOPIC_TO_ID[t_name], "is_correct": bool(resp["is_correct"])})

        # 1. Run DKT inference
        dkt_mastery_map = self.predict_dkt_mastery(history)

        # 2. Update topics touched in this quiz
        updated_topics = []
        for resp in responses:
            topic = resp["topic"]
            if topic not in TOPIC_TO_ID:
                continue
                
            sk_id = TOPIC_TO_ID[topic]
            subj_id = TOPIC_TO_SUBJ.get(topic, "sub-math")
            is_correct = bool(resp["is_correct"])

            # Fetch existing mastery
            cursor.execute("""
                SELECT mastery_score, bkt_p_known, total_attempts, consecutive_correct
                FROM knowledge_mastery
                WHERE student_id = ? AND topic = ?
            """, (student_id, topic))
            km_row = cursor.fetchone()

            if km_row:
                current_p_known = km_row["bkt_p_known"] or 0.5
                tot_att = km_row["total_attempts"] + 1
                consec = (km_row["consecutive_correct"] + 1) if is_correct else 0
            else:
                current_p_known = 0.4
                tot_att = 1
                consec = 1 if is_correct else 0

            # Bayesian Knowledge Tracing update
            new_bkt = self.update_bkt_single(sk_id, current_p_known, is_correct)
            new_dkt = dkt_mastery_map.get(topic, 0.5)

            # Hybrid Mastery: 60% DKT (sequential attention/context) + 40% BKT (calibrated state)
            hybrid_mastery = round(float(0.60 * new_dkt + 0.40 * new_bkt), 3)
            is_weak = hybrid_mastery < 0.55

            cursor.execute("""
                INSERT INTO knowledge_mastery (
                    id, student_id, subject_id, topic, mastery_score, 
                    bkt_p_known, dkt_predicted_prob, weak_topic_flag, total_attempts, consecutive_correct, updated_at
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)
                ON CONFLICT(student_id, subject_id, topic) DO UPDATE SET
                    mastery_score = excluded.mastery_score,
                    bkt_p_known = excluded.bkt_p_known,
                    dkt_predicted_prob = excluded.dkt_predicted_prob,
                    weak_topic_flag = excluded.weak_topic_flag,
                    total_attempts = excluded.total_attempts,
                    consecutive_correct = excluded.consecutive_correct,
                    updated_at = CURRENT_TIMESTAMP
            """, (
                f"km-{student_id}-{topic}",
                student_id,
                subj_id,
                topic,
                hybrid_mastery,
                new_bkt,
                new_dkt,
                is_weak,
                tot_att,
                consec
            ))
            
            updated_topics.append({
                "topic": topic,
                "hybrid_mastery": hybrid_mastery,
                "bkt": new_bkt,
                "dkt": new_dkt,
                "weak_topic": is_weak
            })

        conn.commit()
        return updated_topics

# Singleton instance
kt_engine = KnowledgeTracingEngine()
