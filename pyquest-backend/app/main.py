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
                VALUES ('student', 'Dev Mitran', ?, '1234', 632, 1, '🤖')
            """, (hash_password("python123"),))
            student_id = cursor.lastrowid
            print("Seeded profile for Dev Mitran")
        else:
            student_id = existing["id"]
            # Ensure name is updated to Dev Mitran without grade mention, and PRESERVE all completed progress
            cursor.execute("UPDATE students SET name = 'Dev Mitran', avatar = '🤖' WHERE id = ? AND (name != 'Dev Mitran' OR avatar != '🤖')", (student_id,))
            print("Retained existing student progress for Dev Mitran")

        # Seed / enforce baseline milestone: Level 1 (70%) and Level 2 (72%) completed, Level 3 unlocked
        seed_baseline_milestones(cursor, student_id)
            
        # Ensure default Instructor account is provisioned
        cursor.execute("SELECT id FROM teachers WHERE username = 'teacher'")
        if not cursor.fetchone():
            cursor.execute("""
                INSERT INTO teachers (username, name, hashed_password, email, role)
                VALUES ('teacher', 'Master Instructor', ?, 'instructor@pyquest.local', 'teacher')
            """, (hash_password("teach123"),))
            print("Seeded default teacher account: teacher / teach123")


def seed_baseline_milestones(cursor, student_id: int):
    """Ensures Dev Mitran has Levels 1 (70%) and 2 (72%) completed and Level 3 unlocked."""
    baseline_lessons = [
        (1, "1-1", 'print("Hello, World!")\n'),
        (1, "1-2", 'print("Minecraft")\nprint("Pizza")\n'),
        (1, "1-3", '# Robot activation note\nprint("Systems Online!")\n'),
        (1, "1-4", 'print("PyQuest", 2026)\n'),
        (1, "1-5", 'print("Ready to Code!")\n'),
        (2, "2-1", 'hero = "Iron Man"\nprint(hero)\n'),
        (2, "2-2", 'age = 11\nheight = 1.45\nprint(age)\nprint(height)\n'),
        (2, "2-3", 'has_key = True\nprint(has_key)\n'),
        (2, "2-4", 'fav_color = input("Favorite color: ")\nprint(fav_color)\n'),
        (2, "2-5", 's = "15"\nnum = int(s)\nprint(num + 5)\n'),
    ]

    for lvl_id, lsn_id, sol_code in baseline_lessons:
        cursor.execute("""
            INSERT INTO lesson_progress (
                student_id, level_id, lesson_id, completed, hints_used,
                code_submitted, completed_at, status, first_started_at,
                last_activity_at, attempts_count, attendance_verified, mastery_status
            )
            VALUES (?, ?, ?, 1, 0, ?, CURRENT_TIMESTAMP, 'completed', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 1, 1, 'proficient')
            ON CONFLICT(student_id, level_id, lesson_id) DO UPDATE SET
                completed = 1,
                status = 'completed',
                attendance_verified = 1,
                code_submitted = COALESCE(NULLIF(lesson_progress.code_submitted, ''), excluded.code_submitted),
                completed_at = COALESCE(lesson_progress.completed_at, excluded.completed_at)
        """, (student_id, lvl_id, lsn_id, sol_code))

    # Level 1 completed with score 70.0 (1 star)
    cursor.execute("""
        INSERT INTO level_progress (student_id, level_id, status, stars, best_score, attempts_count, completed_at)
        VALUES (?, 1, 'completed', 1, 70.0, 1, CURRENT_TIMESTAMP)
        ON CONFLICT(student_id, level_id) DO UPDATE SET
            status = 'completed',
            stars = CASE WHEN level_progress.status != 'completed' THEN 1 ELSE MAX(level_progress.stars, 1) END,
            best_score = CASE WHEN level_progress.status != 'completed' OR level_progress.best_score = 0.0 THEN 70.0 ELSE level_progress.best_score END,
            attempts_count = MAX(level_progress.attempts_count, 1),
            completed_at = COALESCE(level_progress.completed_at, CURRENT_TIMESTAMP)
    """, (student_id,))

    # Level 2 completed with score 72.0 (1 star)
    cursor.execute("""
        INSERT INTO level_progress (student_id, level_id, status, stars, best_score, attempts_count, completed_at)
        VALUES (?, 2, 'completed', 1, 72.0, 1, CURRENT_TIMESTAMP)
        ON CONFLICT(student_id, level_id) DO UPDATE SET
            status = 'completed',
            stars = CASE WHEN level_progress.status != 'completed' THEN 1 ELSE MAX(level_progress.stars, 1) END,
            best_score = CASE WHEN level_progress.status != 'completed' OR level_progress.best_score = 0.0 THEN 72.0 ELSE level_progress.best_score END,
            attempts_count = MAX(level_progress.attempts_count, 1),
            completed_at = COALESCE(level_progress.completed_at, CURRENT_TIMESTAMP)
    """, (student_id,))

    # Level 3 unlocked and ready to start (preserve if already completed later)
    cursor.execute("""
        INSERT INTO level_progress (student_id, level_id, status, stars, best_score, attempts_count)
        VALUES (?, 3, 'unlocked', 0, 0.0, 0)
        ON CONFLICT(student_id, level_id) DO UPDATE SET
            status = CASE WHEN level_progress.status = 'locked' THEN 'unlocked' ELSE level_progress.status END
    """, (student_id,))

    for lvl in range(4, 16):
        cursor.execute("""
            INSERT OR IGNORE INTO level_progress (student_id, level_id, status, stars, best_score, attempts_count)
            VALUES (?, ?, 'locked', 0, 0.0, 0)
        """, (student_id, lvl))

    # Ensure test_results entries exist for Level 1 (70) and Level 2 (72)
    for lvl_id, score in [(1, 70.0), (2, 72.0)]:
        cursor.execute("SELECT id FROM test_results WHERE student_id = ? AND level_id = ?", (student_id, lvl_id))
        if not cursor.fetchone():
            cursor.execute("""
                INSERT INTO test_results (
                    student_id, level_id, score_percentage, passed, accuracy,
                    hints_penalty, time_taken_seconds, weak_topics, answers_json
                ) VALUES (?, ?, ?, 1, ?, 0, 420, '[]', '[]')
            """, (student_id, lvl_id, score, score))

    # Ensure XP is at least baseline (632)
    cursor.execute("UPDATE students SET xp = MAX(xp, 632) WHERE id = ?", (student_id,))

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
