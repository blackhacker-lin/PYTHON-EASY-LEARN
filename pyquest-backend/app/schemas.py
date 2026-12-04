from pydantic import BaseModel, Field
from typing import List, Optional, Any, Dict

class StudentRegister(BaseModel):
    username: str
    name: str
    password: str
    parent_pin: Optional[str] = "1234"
    avatar: Optional[str] = "🧙‍♂️"

class StudentLogin(BaseModel):
    username: str
    password: str

class PinVerify(BaseModel):
    pin: str

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    role: str = "student"
    student: Dict[str, Any]

class TeacherLogin(BaseModel):
    username: str
    password: str

class TeacherRegister(BaseModel):
    username: str
    name: str
    password: str
    email: Optional[str] = None
    provisioning_key: str

class TeacherTokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    role: str = "teacher"
    teacher: Dict[str, Any]

class LessonProgressUpdate(BaseModel):
    level_id: int
    lesson_id: str
    completed: bool = True
    hints_used: int = 0
    code_submitted: Optional[str] = ""

class LessonStartRequest(BaseModel):
    level_id: int
    lesson_id: str

class LessonInteractRequest(BaseModel):
    level_id: int
    lesson_id: str
    activity_type: str # 'code_run', 'hint_viewed', 'predict_answered', 'exercise_attempted'
    details: Optional[str] = ""

class LessonAutosaveRequest(BaseModel):
    level_id: int
    lesson_id: str
    code_submitted: str = ""
    hints_used: int = 0
    time_spent_delta: int = 0

class AttendanceUpdateRequest(BaseModel):
    level_id: int
    lesson_id: str
    attended: bool = True

class TestAnswerSubmit(BaseModel):
    question_id: str
    topic: str
    given_answer: Optional[Any] = ""
    correct: bool

class TestSubmitRequest(BaseModel):
    level_id: int
    time_taken_seconds: int
    hints_used: int = 0
    answers: List[TestAnswerSubmit]

class LevelUnlockRequest(BaseModel):
    level_id: int
    unlock: bool = True

class ResetTestRequest(BaseModel):
    student_id: int
    level_id: int

class ResetLessonRequest(BaseModel):
    student_id: int
    level_id: int
    lesson_id: str

class CustomQuestionCreate(BaseModel):
    level_id: int
    topic: str
    question_type: str # mcq, fill_blank, predict_output, find_bug, write_code
    prompt: str
    code_snippet: Optional[str] = None
    options: Optional[List[str]] = []
    correct_answer: str
    explanation: str
    starter_code: Optional[str] = None
    test_cases: Optional[List[Dict[str, Any]]] = []
