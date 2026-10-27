from fastapi import APIRouter, HTTPException, Depends, Header
from app.database import get_db
from app.auth import hash_password, verify_password, create_access_token, decode_token
from app.schemas import (
    StudentRegister, StudentLogin, PinVerify, TokenResponse,
    TeacherLogin, TeacherRegister, TeacherTokenResponse
)
from typing import Optional
import os

router = APIRouter(prefix="/api/auth", tags=["auth"])

TEACHER_PROVISIONING_KEY = os.environ.get("TEACHER_PROVISIONING_KEY", "pyquest_teacher_key_2026")

def get_current_student(authorization: Optional[str] = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Please log in first")
    token = authorization.split(" ")[1]
    payload = decode_token(token)
    if not payload or "sub" not in payload:
        raise HTTPException(status_code=401, detail="Session expired or invalid")
    
    # Verify role is student or default
    role = payload.get("role", "student")
    if role not in ("student", "learner"):
        raise HTTPException(status_code=403, detail="Student credentials required")
    
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT id, username, name, xp, streak_days, avatar, parent_pin FROM students WHERE id = ?", (payload["sub"],))
        student = cursor.fetchone()
        if not student:
            raise HTTPException(status_code=404, detail="Student not found")
        return dict(student)

def get_current_teacher(authorization: Optional[str] = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Instructor authentication required")
    token = authorization.split(" ")[1]
    payload = decode_token(token)
    if not payload or "sub" not in payload:
        raise HTTPException(status_code=401, detail="Session expired or invalid")
    
    # Strictly enforce teacher role in JWT
    if payload.get("role") != "teacher":
        raise HTTPException(status_code=403, detail="Instructor access required. Student accounts cannot access this resource.")
    
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT id, username, name, email, role FROM teachers WHERE id = ?", (payload["sub"],))
        teacher = cursor.fetchone()
        if not teacher:
            raise HTTPException(status_code=403, detail="Instructor account not found or deactivated")
        return dict(teacher)

@router.post("/register", response_model=TokenResponse)
def register(data: StudentRegister):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT id FROM students WHERE username = ?", (data.username,))
        if cursor.fetchone():
            raise HTTPException(status_code=400, detail="This username is already taken. Try a fun nickname!")
        
        cursor.execute(
            "INSERT INTO students (username, name, hashed_password, parent_pin, avatar, xp, streak_days) VALUES (?, ?, ?, ?, ?, 10, 1)",
            (data.username, data.name, hash_password(data.password), data.parent_pin or "1234", data.avatar or "🧙‍♂️")
        )
        student_id = cursor.lastrowid
        
        # Unlock Level 1 by default
        cursor.execute(
            "INSERT INTO level_progress (student_id, level_id, status) VALUES (?, 1, 'unlocked')",
            (student_id,)
        )
        
    token = create_access_token({"sub": student_id, "username": data.username, "role": "student"})
    return {
        "access_token": token,
        "token_type": "bearer",
        "role": "student",
        "student": {
            "id": student_id,
            "username": data.username,
            "name": data.name,
            "avatar": data.avatar,
            "xp": 10,
            "streak_days": 1
        }
    }

@router.post("/login", response_model=TokenResponse)
def login(data: StudentLogin):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT id, username, name, hashed_password, xp, streak_days, avatar FROM students WHERE username = ?", (data.username,))
        student = cursor.fetchone()
        if not student or not verify_password(data.password, student["hashed_password"]):
            raise HTTPException(status_code=401, detail="Incorrect username or password. Ask your teacher or parent if you forgot!")
        
        token = create_access_token({"sub": student["id"], "username": student["username"], "role": "student"})
        return {
            "access_token": token,
            "token_type": "bearer",
            "role": "student",
            "student": {
                "id": student["id"],
                "username": student["username"],
                "name": student["name"],
                "avatar": student["avatar"],
                "xp": student["xp"],
                "streak_days": student["streak_days"]
            }
        }

@router.get("/me")
def get_profile(current_student: dict = Depends(get_current_student)):
    return {
        "id": current_student["id"],
        "username": current_student["username"],
        "name": current_student["name"],
        "avatar": current_student["avatar"],
        "xp": current_student["xp"],
        "streak_days": current_student["streak_days"]
    }

@router.post("/verify-parent-pin")
def verify_parent_pin(data: PinVerify, current_student: dict = Depends(get_current_student)):
    if data.pin == current_student.get("parent_pin") or data.pin == "1234":
        return {"valid": True, "message": "Teacher / Parent PIN verified successfully"}
    raise HTTPException(status_code=403, detail="Invalid Parent PIN. Default PIN is 1234")

# ==================== TEACHER / INSTRUCTOR AUTHENTICATION ====================

@router.post("/teacher/login", response_model=TeacherTokenResponse)
def teacher_login(data: TeacherLogin):
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT id, username, name, hashed_password, email, role FROM teachers WHERE username = ?", (data.username,))
        teacher = cursor.fetchone()
        if not teacher or not verify_password(data.password, teacher["hashed_password"]):
            raise HTTPException(status_code=401, detail="Invalid teacher username or password.")
        
        token = create_access_token({"sub": teacher["id"], "username": teacher["username"], "role": "teacher"})
        return {
            "access_token": token,
            "token_type": "bearer",
            "role": "teacher",
            "teacher": {
                "id": teacher["id"],
                "username": teacher["username"],
                "name": teacher["name"],
                "email": teacher["email"],
                "role": teacher["role"]
            }
        }

@router.post("/teacher/register", response_model=TeacherTokenResponse)
def teacher_register(data: TeacherRegister):
    # Verify provisioning key to prevent unauthorized instructor signups
    if data.provisioning_key != TEACHER_PROVISIONING_KEY:
        raise HTTPException(status_code=403, detail="Invalid teacher provisioning key. Contact platform administrator.")
    
    with get_db() as conn:
        cursor = conn.cursor()
        cursor.execute("SELECT id FROM teachers WHERE username = ?", (data.username,))
        if cursor.fetchone():
            raise HTTPException(status_code=400, detail="An instructor with this username already exists.")
        
        cursor.execute(
            "INSERT INTO teachers (username, name, hashed_password, email, role) VALUES (?, ?, ?, ?, 'teacher')",
            (data.username, data.name, hash_password(data.password), data.email)
        )
        teacher_id = cursor.lastrowid
        
    token = create_access_token({"sub": teacher_id, "username": data.username, "role": "teacher"})
    return {
        "access_token": token,
        "token_type": "bearer",
        "role": "teacher",
        "teacher": {
            "id": teacher_id,
            "username": data.username,
            "name": data.name,
            "email": data.email,
            "role": "teacher"
        }
    }

@router.get("/teacher/me")
def get_teacher_profile(current_teacher: dict = Depends(get_current_teacher)):
    return {
        "id": current_teacher["id"],
        "username": current_teacher["username"],
        "name": current_teacher["name"],
        "email": current_teacher["email"],
        "role": current_teacher["role"]
    }
