from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import init_db, get_db
from app.auth import hash_password
from app.routers import auth_router, progress_router, tests_router, teacher_router, cert_router

app = FastAPI(
    title="PyQuest API",
    description="Backend API for PyQuest - Python Learning Adventure",
    version="1.0.0"
)

# Enable CORS for local Vite development and offline web app
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include API routers
app.include_router(auth_router.router)
app.include_router(progress_router.router)
app.include_router(tests_router.router)
app.include_router(teacher_router.router)
app.include_router(cert_router.router)

@app.on_event("startup")
def startup_event():
    init_db()
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT id FROM students WHERE username = 'student'")
        existing = cursor.fetchone()
        if not existing:
            cursor.execute("""
                INSERT INTO students (username, name, hashed_password, parent_pin, xp, streak_days, avatar)
                VALUES ('student', 'Dev Mitran', ?, '1234', 0, 1, '🤖')
            """, (hash_password("python123"),))
            student_id = cursor.lastrowid
            
            # Start fresh for new student: Level 1 unlocked with 0 stars
            cursor.execute("INSERT OR IGNORE INTO level_progress (student_id, level_id, status, stars, best_score, attempts_count) VALUES (?, 1, 'unlocked', 0, 0.0, 0)", (student_id,))
            for lvl in range(2, 16):
                cursor.execute("INSERT OR IGNORE INTO level_progress (student_id, level_id, status, stars, best_score, attempts_count) VALUES (?, ?, 'locked', 0, 0.0, 0)", (student_id, lvl))
            print("Seeded fresh profile for Dev Mitran")
        else:
            student_id = existing["id"]
            # Ensure name is updated to Dev Mitran without grade mention, and PRESERVE all completed progress
            cursor.execute("UPDATE students SET name = 'Dev Mitran', avatar = '🤖' WHERE id = ? AND name != 'Dev Mitran'", (student_id,))
            print("Retained existing student progress for Dev Mitran")
            
        # Ensure default Instructor account is provisioned
        cursor.execute("SELECT id FROM teachers WHERE username = 'teacher'")
        if not cursor.fetchone():
            cursor.execute("""
                INSERT INTO teachers (username, name, hashed_password, email, role)
                VALUES ('teacher', 'Master Instructor', ?, 'instructor@pyquest.local', 'teacher')
            """, (hash_password("teach123"),))
            print("Seeded default teacher account: teacher / teach123")

@app.get("/api/health")
def health_check():
    return {"status": "ok", "app": "PyQuest", "student": "Dev Mitran", "track": "1-Week Fast Track"}

# Serve frontend production bundle if dist exists (Production / Railway)
import os
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

# Check candidate paths for built frontend dist
FRONTEND_DIST = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "pyquest-frontend", "dist"))
if not os.path.exists(FRONTEND_DIST):
    FRONTEND_DIST = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "dist"))

if os.path.exists(FRONTEND_DIST):
    assets_dir = os.path.join(FRONTEND_DIST, "assets")
    if os.path.exists(assets_dir):
        app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

    @app.get("/{full_path:path}")
    async def serve_spa(full_path: str):
        if full_path.startswith("api"):
            return None
        file_path = os.path.join(FRONTEND_DIST, full_path)
        if os.path.exists(file_path) and os.path.isfile(file_path):
            return FileResponse(file_path)
        return FileResponse(os.path.join(FRONTEND_DIST, "index.html"))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8001))
    uvicorn.run("app.main:app", host="0.0.0.0", port=port, reload=False)
