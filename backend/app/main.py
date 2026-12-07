"""
Main FastAPI Application Entry Point
====================================
AI-Powered Gamified Learning Platform for Rural Education
Integrates:
- DKT LSTM & BKT Knowledge Tracing Engine
- Adaptive Learning Recommendations
- RAG AI Tutor with Socratic Pedagogical Guidance
- Multilingual Engine (Kannada, Hindi, Tamil, Telugu, English)
- Gamification Engine (XP, Levels, Streaks, Badges)
- Offline-First PWA Synchronization
- Teacher Classroom Analytics Dashboard
"""

import os
import sys
import json

# Ensure backend directory is in sys.path regardless of execution entrypoint
CURRENT_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.dirname(CURRENT_DIR)
if BACKEND_DIR not in sys.path:
    sys.path.insert(0, BACKEND_DIR)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

from app.database import init_db
from app.routers import auth, curriculum, quiz, recommendations, tutor, sync, teacher, gamification

app = FastAPI(
    title="RuralEdu AI Gamified Learning Platform",
    description="Adaptive Knowledge Tracing, Multilingual Socratic AI Tutor & Offline-First Rural Education System",
    version="2.0.0"
)

# Enable CORS for frontend Vite / PWA development and production
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.middleware("http")
async def add_cache_control_headers(request, call_next):
    response = await call_next(request)
    path = request.url.path
    if path == "/" or path.endswith(".html") or path == "/sw.js" or path.endswith("manifest.json"):
        response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
        response.headers["Pragma"] = "no-cache"
        response.headers["Expires"] = "0"
    return response

# Startup event: ensure database schema and seed data are ready
@app.on_event("startup")
def on_startup():
    print("[SYSTEM] Starting RuralEdu AI Platform Backend...")
    init_db()
    print("[SYSTEM] RuralEdu AI Platform ready to serve requests.")

# Mount routers
app.include_router(auth.router)
app.include_router(curriculum.router)
app.include_router(quiz.router)
app.include_router(recommendations.router)
app.include_router(tutor.router)
app.include_router(sync.router)
app.include_router(teacher.router)
app.include_router(gamification.router)

# Model Evaluation Metrics API
EVAL_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), "ml_pipeline", "evaluation")
FRONTEND_DIST = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), "frontend", "dist")

@app.get("/api/evaluation/metrics")
def get_evaluation_metrics():
    metrics_path = os.path.join(EVAL_DIR, "model_comparison_metrics.json")
    if os.path.exists(metrics_path):
        with open(metrics_path, "r", encoding="utf-8") as f:
            return json.load(f)
    return {"status": "metrics_pending"}

@app.get("/api/evaluation/chart/{chart_name}")
def get_evaluation_chart(chart_name: str):
    allowed_charts = [
        "model_comparison_metrics.png",
        "roc_curves_comparison.png",
        "dkt_sakt_convergence.png",
        "dkt_confusion_matrix.png"
    ]
    if chart_name not in allowed_charts:
        return {"error": "Invalid chart name"}
    file_path = os.path.join(EVAL_DIR, chart_name)
    if os.path.exists(file_path):
        return FileResponse(file_path, media_type="image/png")
    return {"error": "Chart not found"}

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy",
        "platform": "RuralEdu AI Platform 2.0",
        "ml_models": ["Logistic Regression", "Random Forest", "XGBoost", "BKT", "DKT (LSTM)", "SAKT (Transformer)"],
        "supported_languages": ["kn", "en", "hi", "ta", "te"],
        "offline_sync_support": True
    }

# Mount static frontend build if present
if os.path.exists(FRONTEND_DIST):
    app.mount("/", StaticFiles(directory=FRONTEND_DIST, html=True), name="frontend")
else:
    @app.get("/")
    def root():
        return {
            "name": "AI-Powered Gamified Learning Platform API",
            "reference_paper": "Gamified Learning Platform for Rural Education (IJRASET 2026)",
            "docs_url": "/docs"
        }

if __name__ == "__main__":
    import uvicorn
    print("[SYSTEM] Starting server on http://127.0.0.1:8000 ...")
    uvicorn.run(app, host="0.0.0.0", port=8000)
