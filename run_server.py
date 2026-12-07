"""
Root Application Server Launcher
================================
Run this file from anywhere to start the unified platform server:
    python gamified/run_server.py
or:
    cd gamified && python run_server.py
"""

import sys
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
BACKEND_DIR = os.path.join(BASE_DIR, "backend")

if BACKEND_DIR not in sys.path:
    sys.path.insert(0, BACKEND_DIR)

from app.main import app

if __name__ == "__main__":
    import uvicorn
    print("\n" + "=" * 65)
    print("   AI-POWERED GAMIFIED LEARNING PLATFORM FOR RURAL EDUCATION")
    print("=" * 65)
    print(">> Server Address:  http://127.0.0.1:8000")
    print(">> Web Application: http://localhost:8000")
    print(">> API Docs:        http://localhost:8000/docs")
    print(">> Health Status:   http://localhost:8000/api/health")
    print("=" * 65 + "\n")
    uvicorn.run(app, host="0.0.0.0", port=8000)
