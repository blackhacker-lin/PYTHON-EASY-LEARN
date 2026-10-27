from fastapi import APIRouter, HTTPException, Depends, Query
from app.database import get_db
from app.routers.auth_router import get_current_teacher
from app.schemas import (
    LevelUnlockRequest, ResetTestRequest, ResetLessonRequest,
    AttendanceUpdateRequest, CustomQuestionCreate
)
from app.teacher_manuals.registry import (
    get_lesson_manual, get_all_manual_summaries, get_level_manuals, get_curriculum_coverage
)
import json
from datetime import datetime
from typing import Optional, List

router = APIRouter(prefix="/api/teacher", tags=["teacher"])

# ==================== 1. STUDENT ROSTER & MONITORING ====================

@router.get("/students")
def get_students_list(
    search: Optional[str] = Query(None),
    current_teacher: dict = Depends(get_current_teacher)
):
    """Lists all students with high-level curriculum progress and attendance metrics."""
    with get_db() as conn:
        cursor = conn.cursor()
        
        query = "SELECT id, username, name, xp, streak_days, last_active_date, avatar, created_at FROM students"
        params = []
        if search:
            query += " WHERE name LIKE ? OR username LIKE ?"
            params.extend([f"%{search}%", f"%{search}%"])
        query += " ORDER BY xp DESC, name ASC"
        
        cursor.execute(query, params)
        students = [dict(r) for r in cursor.fetchall()]
        
        # Enrich with lesson progress stats
        for s in students:
            sid = s["id"]
            # Completed lessons
            cursor.execute("SELECT COUNT(*) FROM lesson_progress WHERE student_id = ? AND completed = 1", (sid,))
            completed_count = cursor.fetchone()[0]
            
            # Participated or started
            cursor.execute("SELECT COUNT(*) FROM lesson_progress WHERE student_id = ? AND status IN ('started', 'participated')", (sid,))
            in_progress_count = cursor.fetchone()[0]
            
            # Attendance verified
            cursor.execute("SELECT COUNT(*) FROM lesson_progress WHERE student_id = ? AND attendance_verified = 1", (sid,))
            attendance_count = cursor.fetchone()[0]
            
            # Completed levels
            cursor.execute("SELECT COUNT(*) FROM level_progress WHERE student_id = ? AND status = 'completed'", (sid,))
            completed_levels = cursor.fetchone()[0]
            
            # Unlocked levels
            cursor.execute("SELECT COUNT(*) FROM level_progress WHERE student_id = ? AND status IN ('unlocked', 'completed')", (sid,))
            unlocked_levels = cursor.fetchone()[0]
            
            s["completed_lessons_count"] = completed_count
            s["in_progress_lessons_count"] = in_progress_count
            s["attendance_verified_count"] = attendance_count
            s["completed_levels_count"] = completed_levels
            s["unlocked_levels_count"] = unlocked_levels
            s["total_lessons"] = 75
            s["completion_percentage"] = round((completed_count / 75) * 100, 1)
            s["attendance_percentage"] = round((attendance_count / 75) * 100, 1)

    return {
        "teacher": {
            "id": current_teacher["id"],
            "name": current_teacher["name"],
            "username": current_teacher["username"]
        },
        "total_students": len(students),
        "students": students
    }

@router.get("/students/{student_id}/history")
def get_student_lesson_history(
    student_id: int,
    level_filter: Optional[int] = Query(None),
    current_teacher: dict = Depends(get_current_teacher)
):
    """
    Returns full lesson-by-lesson history for a student across all 75 curriculum lessons,
    linking directly to each lesson's dedicated teaching manual.
    """
    with get_db() as conn:
        cursor = conn.cursor()
        
        # Verify student exists
        cursor.execute("SELECT id, username, name, xp, streak_days, last_active_date, avatar FROM students WHERE id = ?", (student_id,))
        student_row = cursor.fetchone()
        if not student_row:
            raise HTTPException(status_code=404, detail="Student not found")
        student_info = dict(student_row)
        
        # Get all progress records for student
        cursor.execute("""
            SELECT level_id, lesson_id, completed, hints_used, code_submitted, completed_at,
                   status, first_started_at, last_activity_at, attempts_count,
                   time_spent_seconds, attendance_verified, mastery_status
            FROM lesson_progress
            WHERE student_id = ?
        """, (student_id,))
        progress_map = {(r["level_id"], r["lesson_id"]): dict(r) for r in cursor.fetchall()}
        
        # Get test results for student
        cursor.execute("""
            SELECT id, level_id, score_percentage, passed, accuracy, hints_penalty,
                   time_taken_seconds, weak_topics, timestamp
            FROM test_results
            WHERE student_id = ?
            ORDER BY timestamp DESC
        """, (student_id,))
        test_results = [dict(r) for r in cursor.fetchall()]
        for t in test_results:
            try:
                t["weak_topics"] = json.loads(t["weak_topics"])
            except Exception:
                t["weak_topics"] = []
                
        # Get level progress summary
        cursor.execute("""
            SELECT level_id, status, stars, best_score, attempts_count, completed_at
            FROM level_progress
            WHERE student_id = ?
            ORDER BY level_id ASC
        """, (student_id,))
        level_progress_rows = {r["level_id"]: dict(r) for r in cursor.fetchall()}

    # Build the full 75-lesson matrix linking to manuals
    all_summaries = get_all_manual_summaries()
    lessons_history = []
    incomplete_lessons = []
    
    for summary in all_summaries:
        lvl_id = summary["level_id"]
        lsn_id = summary["lesson_id"]
        
        if level_filter is not None and lvl_id != level_filter:
            continue
            
        record = progress_map.get((lvl_id, lsn_id))
        
        if record:
            status = record.get("status") or ("completed" if record.get("completed") == 1 else "not_started")
            mastery = record.get("mastery_status") or ("mastered" if record.get("hints_used", 0) == 0 and record.get("completed") == 1 else "learning")
            item = {
                "level_id": lvl_id,
                "level_title": summary["level_title"],
                "lesson_id": lsn_id,
                "lesson_title": summary["lesson_title"],
                "topic": summary["topic"],
                "status": status,
                "completed": record.get("completed") == 1,
                "hints_used": record.get("hints_used", 0),
                "code_submitted": record.get("code_submitted", ""),
                "completed_at": record.get("completed_at"),
                "first_started_at": record.get("first_started_at"),
                "last_activity_at": record.get("last_activity_at"),
                "attempts_count": record.get("attempts_count", 0),
                "attendance_verified": bool(record.get("attendance_verified", 0)),
                "mastery_status": mastery,
                "manual_available": True
            }
        else:
            item = {
                "level_id": lvl_id,
                "level_title": summary["level_title"],
                "lesson_id": lsn_id,
                "lesson_title": summary["lesson_title"],
                "topic": summary["topic"],
                "status": "not_started",
                "completed": False,
                "hints_used": 0,
                "code_submitted": "",
                "completed_at": None,
                "first_started_at": None,
                "last_activity_at": None,
                "attempts_count": 0,
                "attendance_verified": False,
                "mastery_status": "not_started",
                "manual_available": True
            }
            
        lessons_history.append(item)
        if item["status"] in ("started", "participated") or (item["status"] == "completed" and item["hints_used"] > 2):
            incomplete_lessons.append(item)

    # Calculate overall metrics
    completed_total = sum(1 for l in lessons_history if l["completed"])
    attended_total = sum(1 for l in lessons_history if l["attendance_verified"])

    return {
        "student": student_info,
        "metrics": {
            "total_lessons": len(lessons_history),
            "completed_count": completed_total,
            "attended_count": attended_total,
            "completion_percentage": round((completed_total / max(len(lessons_history), 1)) * 100, 1),
            "attendance_percentage": round((attended_total / max(len(lessons_history), 1)) * 100, 1)
        },
        "level_progress": level_progress_rows,
        "lessons_history": lessons_history,
        "incomplete_or_revision_needed": incomplete_lessons,
        "test_results": test_results
    }

@router.post("/students/{student_id}/attendance")
def update_student_attendance(
    student_id: int,
    data: AttendanceUpdateRequest,
    current_teacher: dict = Depends(get_current_teacher)
):
    """Allows teacher to explicitly mark or verify a student's lesson attendance."""
    now = datetime.utcnow().isoformat()
    val = 1 if data.attended else 0
    with get_db() as conn:
        cursor = conn.cursor()
        
        cursor.execute("""
            INSERT INTO lesson_progress (
                student_id, level_id, lesson_id, attendance_verified, last_activity_at, status
            ) VALUES (?, ?, ?, ?, ?, 'participated')
            ON CONFLICT(student_id, level_id, lesson_id) DO UPDATE SET
                attendance_verified = excluded.attendance_verified,
                last_activity_at = excluded.last_activity_at
        """, (student_id, data.level_id, data.lesson_id, val, now))
        
        # Log attendance event
        cursor.execute("""
            INSERT INTO lesson_activity_logs (student_id, level_id, lesson_id, activity_type, details)
            VALUES (?, ?, ?, 'attendance_marked', ?)
        """, (student_id, data.level_id, data.lesson_id, f"Attendance marked as {data.attended} by teacher {current_teacher['name']}"))
        
    return {
        "success": True,
        "student_id": student_id,
        "lesson_id": data.lesson_id,
        "attendance_verified": data.attended,
        "timestamp": now
    }

@router.post("/students/{student_id}/reset-lesson")
def reset_student_lesson(
    student_id: int,
    data: ResetLessonRequest,
    current_teacher: dict = Depends(get_current_teacher)
):
    """Allows teacher to reset a student's attempt on a lesson so they can try it fresh."""
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
            DELETE FROM lesson_progress
            WHERE student_id = ? AND level_id = ? AND lesson_id = ?
        """, (student_id, data.level_id, data.lesson_id))
        
        cursor.execute("""
            INSERT INTO lesson_activity_logs (student_id, level_id, lesson_id, activity_type, details)
            VALUES (?, ?, ?, 'lesson_reset', ?)
        """, (student_id, data.level_id, data.lesson_id, f"Lesson reset by instructor {current_teacher['name']}"))
        
    return {"success": True, "message": f"Lesson {data.lesson_id} has been reset for student {student_id}."}

# ==================== 2. DEDICATED TEACHING MANUALS API ====================

@router.get("/manuals")
def list_all_manuals(
    level_id: Optional[int] = Query(None),
    current_teacher: dict = Depends(get_current_teacher)
):
    """
    Returns summaries of all 75 dedicated lesson manuals.
    Protected from student access.
    """
    all_manuals = get_all_manual_summaries()
    if level_id is not None:
        all_manuals = [m for m in all_manuals if m.get("level_id") == level_id]
    return {
        "total_manuals": len(all_manuals),
        "manuals": all_manuals
    }

@router.get("/manuals/coverage")
def get_manuals_coverage_report(current_teacher: dict = Depends(get_current_teacher)):
    """Returns curriculum coverage report across all 15 levels and 75 lessons."""
    return get_curriculum_coverage()

@router.get("/manuals/{lesson_id}")
def get_manual_detail(
    lesson_id: str,
    current_teacher: dict = Depends(get_current_teacher)
):
    """
    Returns the complete 18-part dedicated teaching manual for an exact lesson ID (e.g. '1-1').
    Answer keys and pedagogical rubrics are strictly protected by teacher authentication.
    """
    manual = get_lesson_manual(lesson_id)
    if not manual:
        raise HTTPException(status_code=404, detail=f"Teaching manual for lesson '{lesson_id}' not found.")
    return manual

# ==================== 3. BACKWARD-COMPATIBLE DASHBOARD HELPERS ====================

@router.get("/dashboard-data")
def get_teacher_dashboard(
    student_id: Optional[int] = Query(None),
    current_teacher: dict = Depends(get_current_teacher)
):
    """Legacy endpoint preserved for backwards compatibility with existing UI."""
    with get_db() as conn:
        cursor = conn.cursor()
        
        if student_id:
            cursor.execute("SELECT id, username, name, xp, streak_days, last_active_date, avatar, created_at FROM students WHERE id = ?", (student_id,))
        else:
            cursor.execute("SELECT id, username, name, xp, streak_days, last_active_date, avatar, created_at FROM students ORDER BY id ASC LIMIT 1")
            
        student_row = cursor.fetchone()
        if not student_row:
            raise HTTPException(status_code=404, detail="No students registered yet")
        student_info = dict(student_row)
        sid = student_info["id"]
        
        # Level progress overview
        cursor.execute("SELECT level_id, status, stars, best_score, attempts_count, completed_at FROM level_progress WHERE student_id = ? ORDER BY level_id ASC", (sid,))
        level_rows = {r["level_id"]: dict(r) for r in cursor.fetchall()}
        
        levels_summary = []
        for lvl in range(1, 16):
            if lvl in level_rows:
                levels_summary.append(level_rows[lvl])
            else:
                levels_summary.append({
                    "level_id": lvl,
                    "status": "locked",
                    "stars": 0,
                    "best_score": 0.0,
                    "attempts_count": 0,
                    "completed_at": None
                })
                
        # Lesson stats
        cursor.execute("""
            SELECT level_id, COUNT(*) as completed_count, SUM(hints_used) as total_hints
            FROM lesson_progress
            WHERE student_id = ? AND completed = 1
            GROUP BY level_id
        """, (sid,))
        lesson_stats = [dict(r) for r in cursor.fetchall()]
        
        # All test results
        cursor.execute("""
            SELECT id, level_id, score_percentage, passed, accuracy, hints_penalty, time_taken_seconds, weak_topics, timestamp
            FROM test_results
            WHERE student_id = ?
            ORDER BY timestamp DESC
        """, (sid,))
        test_history_rows = cursor.fetchall()
        
        weak_topics_frequency = {}
        total_time_spent_seconds = 0
        tests_history = []
        
        for r in test_history_rows:
            d = dict(r)
            total_time_spent_seconds += d.get("time_taken_seconds", 0)
            try:
                wt_list = json.loads(d["weak_topics"])
                d["weak_topics"] = wt_list
                for wt in wt_list:
                    weak_topics_frequency[wt] = weak_topics_frequency.get(wt, 0) + 1
            except Exception:
                d["weak_topics"] = []
            tests_history.append(d)
            
        return {
            "teacher": current_teacher,
            "student": student_info,
            "levels_summary": levels_summary,
            "lesson_stats": lesson_stats,
            "tests_history": tests_history,
            "weak_topics_frequency": weak_topics_frequency,
            "total_time_spent_minutes": round(total_time_spent_seconds / 60, 1),
            "manuals_coverage": get_curriculum_coverage()
        }

@router.post("/level-lock-toggle")
def toggle_level_lock(data: LevelUnlockRequest, current_teacher: dict = Depends(get_current_teacher)):
    new_status = "unlocked" if data.unlock else "locked"
    with get_db() as conn:
        cursor = conn.cursor()
        # Toggle for all active students or default student 1
        cursor.execute("SELECT id FROM students")
        for s in cursor.fetchall():
            cursor.execute("""
                INSERT INTO level_progress (student_id, level_id, status)
                VALUES (?, ?, ?)
                ON CONFLICT(student_id, level_id) DO UPDATE SET status = excluded.status
            """, (s["id"], data.level_id, new_status))
            
    return {"success": True, "level_id": data.level_id, "status": new_status}

@router.post("/reset-test")
def reset_test(data: ResetTestRequest, current_teacher: dict = Depends(get_current_teacher)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
            UPDATE level_progress
            SET status = 'unlocked', stars = 0, best_score = 0.0
            WHERE student_id = ? AND level_id = ?
        """, (data.student_id, data.level_id))
        
    return {"success": True, "message": f"Level {data.level_id} test has been reset for student {data.student_id}."}

@router.post("/custom-question")
def create_custom_question(data: CustomQuestionCreate, current_teacher: dict = Depends(get_current_teacher)):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO custom_questions (
                level_id, topic, question_type, prompt, code_snippet,
                options_json, correct_answer, explanation, starter_code, test_cases_json
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            data.level_id, data.topic, data.question_type, data.prompt, data.code_snippet,
            json.dumps(data.options or []), data.correct_answer, data.explanation,
            data.starter_code, json.dumps(data.test_cases or [])
        ))
        qid = cursor.lastrowid
        
    return {"success": True, "id": qid, "message": "Custom question added to the question bank!"}
