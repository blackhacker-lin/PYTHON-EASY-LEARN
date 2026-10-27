from fastapi import APIRouter, HTTPException, Depends
from app.database import get_db
from app.routers.auth_router import get_current_student
from app.schemas import TestSubmitRequest
import json
from datetime import datetime

router = APIRouter(prefix="/api/tests", tags=["tests"])

@router.post("/submit")
def submit_test(data: TestSubmitRequest, current_student: dict = Depends(get_current_student)):
    student_id = current_student["id"]
    total_questions = len(data.answers)
    if total_questions == 0:
        raise HTTPException(status_code=400, detail="Cannot grade an empty test submission.")
    
    correct_count = sum(1 for a in data.answers if a.correct)
    accuracy_pct = round((correct_count / total_questions) * 100, 1)
    
    # Calculate score penalty for hints if any (e.g., -1% per hint used, capped at -10%)
    penalty = min(data.hints_used * 1.5, 10.0)
    final_score = max(0.0, round(accuracy_pct - penalty, 1))
    
    passed = final_score >= 70.0
    
    # Identify weak topics from wrong questions
    weak_topics_dict = {}
    for a in data.answers:
        if not a.correct:
            weak_topics_dict[a.topic] = weak_topics_dict.get(a.topic, 0) + 1
            
    # Sort weak topics by frequency
    weak_topics = sorted(weak_topics_dict.keys(), key=lambda t: weak_topics_dict[t], reverse=True)
    
    # Determine stars
    stars = 0
    if passed:
        if final_score >= 90.0:
            stars = 3
        elif final_score >= 80.0:
            stars = 2
        else:
            stars = 1
            
    now = datetime.utcnow().isoformat()
    
    with get_db() as conn:
        cursor = conn.cursor()
        
        # Save test result record
        cursor.execute("""
            INSERT INTO test_results (
                student_id, level_id, score_percentage, passed, accuracy,
                hints_penalty, time_taken_seconds, weak_topics, answers_json, timestamp
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """, (
            student_id, data.level_id, final_score, 1 if passed else 0, accuracy_pct,
            int(penalty), data.time_taken_seconds, json.dumps(weak_topics),
            json.dumps([a.dict() for a in data.answers]), now
        ))
        
        # Fetch current level progress
        cursor.execute("SELECT status, stars, best_score, attempts_count FROM level_progress WHERE student_id = ? AND level_id = ?", (student_id, data.level_id))
        lvl_row = cursor.fetchone()
        attempts = (lvl_row["attempts_count"] if lvl_row else 0) + 1
        best_score = max(lvl_row["best_score"] if lvl_row else 0.0, final_score)
        best_stars = max(lvl_row["stars"] if lvl_row else 0, stars)
        new_status = "completed" if (passed or (lvl_row and lvl_row["status"] == "completed")) else "unlocked"
        
        cursor.execute("""
            INSERT INTO level_progress (student_id, level_id, status, stars, best_score, attempts_count, completed_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            ON CONFLICT(student_id, level_id) DO UPDATE SET
                status = excluded.status,
                stars = excluded.stars,
                best_score = excluded.best_score,
                attempts_count = excluded.attempts_count,
                completed_at = CASE WHEN excluded.status = 'completed' AND level_progress.completed_at IS NULL THEN excluded.completed_at ELSE level_progress.completed_at END
        """, (student_id, data.level_id, new_status, best_stars, best_score, attempts, now if passed else None))
        
        # If passed, unlock next level
        next_level_id = data.level_id + 1
        if passed and next_level_id <= 15:
            cursor.execute("""
                INSERT INTO level_progress (student_id, level_id, status)
                VALUES (?, ?, 'unlocked')
                ON CONFLICT(student_id, level_id) DO NOTHING
            """, (student_id, next_level_id))
            
        # XP calculation
        xp_earned = 0
        if passed:
            xp_earned = 100 + int(final_score) + (stars * 20)
            cursor.execute("UPDATE students SET xp = xp + ? WHERE id = ?", (xp_earned, student_id))
            
        cursor.execute("SELECT xp FROM students WHERE id = ?", (student_id,))
        total_xp = cursor.fetchone()["xp"]
        
    return {
        "passed": passed,
        "score_percentage": final_score,
        "accuracy": accuracy_pct,
        "stars": stars,
        "weak_topics": weak_topics,
        "xp_earned": xp_earned,
        "total_xp": total_xp,
        "next_level_unlocked": passed and (data.level_id < 15),
        "message": "🎉 Woohoo! You passed the level test!" if passed else "Keep your chin up! Review your weak topics and try again for 3 stars! ⭐"
    }

@router.get("/history/{level_id}")
def get_test_history(level_id: int, current_student: dict = Depends(get_current_student)):
    student_id = current_student["id"]
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("""
            SELECT id, score_percentage, passed, accuracy, hints_penalty, time_taken_seconds, weak_topics, timestamp
            FROM test_results
            WHERE student_id = ? AND level_id = ?
            ORDER BY timestamp DESC
        """, (student_id, level_id))
        rows = cursor.fetchall()
        
        history = []
        for r in rows:
            d = dict(r)
            try:
                d["weak_topics"] = json.loads(d["weak_topics"])
            except Exception:
                d["weak_topics"] = []
            history.append(d)
            
        return {"level_id": level_id, "history": history}
