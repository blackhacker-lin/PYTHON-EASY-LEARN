from fastapi import APIRouter, HTTPException, Depends
from app.database import get_db
from app.routers.auth_router import get_current_student
from app.schemas import LessonProgressUpdate, LessonStartRequest, LessonInteractRequest, LessonAutosaveRequest
from datetime import datetime

router = APIRouter(prefix="/api/progress", tags=["progress"])

@router.get("")
def get_progress(current_student: dict = Depends(get_current_student)):
    student_id = current_student["id"]
    with get_db() as conn:
        cursor = conn.cursor()
        
        # Get level progress
        cursor.execute("SELECT level_id, status, stars, best_score, attempts_count FROM level_progress WHERE student_id = ?", (student_id,))
        levels_rows = cursor.fetchall()
        levels_map = {row["level_id"]: dict(row) for row in levels_rows}
        
        # Ensure level 1 is always unlocked at least
        if 1 not in levels_map:
            cursor.execute("INSERT OR IGNORE INTO level_progress (student_id, level_id, status) VALUES (?, 1, 'unlocked')", (student_id,))
            levels_map[1] = {"level_id": 1, "status": "unlocked", "stars": 0, "best_score": 0.0, "attempts_count": 0}
        
        # Build list for levels 1 to 15
        progress_list = []
        for lvl in range(1, 16):
            if lvl in levels_map:
                progress_list.append(levels_map[lvl])
            else:
                progress_list.append({
                    "level_id": lvl,
                    "status": "locked",
                    "stars": 0,
                    "best_score": 0.0,
                    "attempts_count": 0
                })
        
        # Get all lesson records for this student (completed and in-progress)
        cursor.execute("""
            SELECT level_id, lesson_id, completed, hints_used, code_submitted, completed_at,
                   status, first_started_at, last_activity_at, attempts_count,
                   attendance_verified, mastery_status
            FROM lesson_progress
            WHERE student_id = ?
        """, (student_id,))
        all_lessons = [dict(row) for row in cursor.fetchall()]
        completed_lessons = [l for l in all_lessons if l.get("completed") == 1]
        
        # Calculate badges
        badges = []
        for p in progress_list:
            if p["status"] == "completed":
                badges.append({
                    "level_id": p["level_id"],
                    "stars": p["stars"],
                    "earned": True
                })
        
        return {
            "student": current_student,
            "levels": progress_list,
            "completed_lessons": completed_lessons,
            "all_lessons": all_lessons,
            "badges": badges
        }

@router.post("/lesson/start")
def start_lesson(data: LessonStartRequest, current_student: dict = Depends(get_current_student)):
    student_id = current_student["id"]
    now = datetime.utcnow().isoformat()
    with get_db() as conn:
        cursor = conn.cursor()
        
        # Insert or update to 'started' if not already completed
        cursor.execute("""
            INSERT INTO lesson_progress (
                student_id, level_id, lesson_id, status, first_started_at,
                last_activity_at, attempts_count, completed
            )
            VALUES (?, ?, ?, 'started', ?, ?, 1, 0)
            ON CONFLICT(student_id, level_id, lesson_id) DO UPDATE SET
                attempts_count = attempts_count + 1,
                last_activity_at = excluded.last_activity_at,
                first_started_at = COALESCE(lesson_progress.first_started_at, excluded.first_started_at),
                status = CASE WHEN lesson_progress.completed = 1 THEN 'completed' ELSE 'started' END
        """, (student_id, data.level_id, data.lesson_id, now, now))
        
        # Audit log
        cursor.execute("""
            INSERT INTO lesson_activity_logs (student_id, level_id, lesson_id, activity_type, details)
            VALUES (?, ?, ?, 'lesson_opened', 'Student opened lesson instruction view')
        """, (student_id, data.level_id, data.lesson_id))
        
    return {"success": True, "status": "started", "timestamp": now}

@router.post("/lesson/interact")
def interact_lesson(data: LessonInteractRequest, current_student: dict = Depends(get_current_student)):
    student_id = current_student["id"]
    now = datetime.utcnow().isoformat()
    with get_db() as conn:
        cursor = conn.cursor()
        
        cursor.execute("""
            INSERT INTO lesson_progress (
                student_id, level_id, lesson_id, status, first_started_at,
                last_activity_at, attempts_count, completed
            )
            VALUES (?, ?, ?, 'participated', ?, ?, 1, 0)
            ON CONFLICT(student_id, level_id, lesson_id) DO UPDATE SET
                last_activity_at = excluded.last_activity_at,
                status = CASE WHEN lesson_progress.completed = 1 THEN 'completed' ELSE 'participated' END
        """, (student_id, data.level_id, data.lesson_id, now, now))
        
        # Audit log
        cursor.execute("""
            INSERT INTO lesson_activity_logs (student_id, level_id, lesson_id, activity_type, details)
            VALUES (?, ?, ?, ?, ?)
        """, (student_id, data.level_id, data.lesson_id, data.activity_type, data.details or ""))
        
    return {"success": True, "status": "participated", "timestamp": now}

@router.post("/lesson/autosave")
def autosave_lesson_progress(data: LessonAutosaveRequest, current_student: dict = Depends(get_current_student)):
    """Auto-saves a student's live code draft, hints used, and time spent without forcing premature completion."""
    student_id = current_student["id"]
    now = datetime.utcnow().isoformat()
    safe_delta = max(0, min(int(data.time_spent_delta or 0), 3600))
    safe_hints = max(0, int(data.hints_used or 0))

    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO lesson_progress (
                student_id, level_id, lesson_id, code_submitted, hints_used,
                status, first_started_at, last_activity_at, time_spent_seconds, completed
            )
            VALUES (?, ?, ?, ?, ?, 'participated', ?, ?, ?, 0)
            ON CONFLICT(student_id, level_id, lesson_id) DO UPDATE SET
                code_submitted = excluded.code_submitted,
                hints_used = MAX(lesson_progress.hints_used, excluded.hints_used),
                last_activity_at = excluded.last_activity_at,
                first_started_at = COALESCE(lesson_progress.first_started_at, excluded.first_started_at),
                time_spent_seconds = COALESCE(lesson_progress.time_spent_seconds, 0) + excluded.time_spent_seconds,
                status = CASE WHEN lesson_progress.completed = 1 THEN 'completed' ELSE 'participated' END
        """, (
            student_id, data.level_id, data.lesson_id, data.code_submitted,
            safe_hints, now, now, safe_delta
        ))

    return {"success": True, "saved_at": now}

@router.post("/lesson")
def update_lesson_progress(data: LessonProgressUpdate, current_student: dict = Depends(get_current_student)):
    student_id = current_student["id"]
    now = datetime.utcnow().isoformat()
    
    # Calculate mastery status
    if data.hints_used == 0:
        mastery = "mastered"
    elif data.hints_used <= 2:
        mastery = "proficient"
    else:
        mastery = "learning"

    with get_db() as conn:
        cursor = conn.cursor()
        
        # Check if already completed
        cursor.execute(
            "SELECT completed FROM lesson_progress WHERE student_id = ? AND level_id = ? AND lesson_id = ?",
            (student_id, data.level_id, data.lesson_id)
        )
        existing = cursor.fetchone()
        
        cursor.execute("""
            INSERT INTO lesson_progress (
                student_id, level_id, lesson_id, completed, hints_used,
                code_submitted, completed_at, status, last_activity_at,
                attendance_verified, mastery_status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, 'completed', ?, 1, ?)
            ON CONFLICT(student_id, level_id, lesson_id) DO UPDATE SET
                completed = excluded.completed,
                hints_used = excluded.hints_used,
                code_submitted = excluded.code_submitted,
                completed_at = excluded.completed_at,
                status = 'completed',
                last_activity_at = excluded.last_activity_at,
                attendance_verified = 1,
                mastery_status = excluded.mastery_status
        """, (
            student_id, data.level_id, data.lesson_id, 1 if data.completed else 0,
            data.hints_used, data.code_submitted or "", now, now, mastery
        ))
        
        # Audit log
        cursor.execute("""
            INSERT INTO lesson_activity_logs (student_id, level_id, lesson_id, activity_type, details)
            VALUES (?, ?, ?, 'lesson_completed', ?)
        """, (student_id, data.level_id, data.lesson_id, f"Passed all tests. Hints used: {data.hints_used}, Mastery: {mastery}"))
        
        # Award XP if first time completed
        xp_gain = 0
        if not existing or existing["completed"] == 0:
            xp_gain = 25 - min(data.hints_used * 5, 15) # 10 to 25 XP
            cursor.execute("UPDATE students SET xp = xp + ? WHERE id = ?", (xp_gain, student_id))
            
        cursor.execute("SELECT xp FROM students WHERE id = ?", (student_id,))
        updated_xp = cursor.fetchone()["xp"]
        
        return {
            "success": True,
            "xp_awarded": xp_gain,
            "total_xp": updated_xp,
            "mastery_status": mastery,
            "message": "Lesson completed! Keep up the awesome work! 🌟"
        }
