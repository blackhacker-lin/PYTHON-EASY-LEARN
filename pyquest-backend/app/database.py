import sqlite3
import os
from contextlib import contextmanager

DB_DIR = os.path.dirname(os.path.abspath(__file__))
DB_PATH = os.path.join(DB_DIR, "pyquest.db")

@contextmanager
def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()

def init_db():
    with get_db() as conn:
        cursor = conn.cursor()
        
        # Students table
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS students (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            name TEXT NOT NULL,
            hashed_password TEXT NOT NULL,
            parent_pin TEXT NOT NULL DEFAULT '1234',
            xp INTEGER DEFAULT 0,
            streak_days INTEGER DEFAULT 1,
            last_active_date TEXT,
            avatar TEXT DEFAULT '🧙‍♂️',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        """)

        # Teachers table
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS teachers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            name TEXT NOT NULL,
            hashed_password TEXT NOT NULL,
            email TEXT,
            role TEXT NOT NULL DEFAULT 'teacher', -- 'teacher', 'lead_instructor'
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        """)
        
        # Level progress table
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS level_progress (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id INTEGER NOT NULL,
            level_id INTEGER NOT NULL,
            status TEXT DEFAULT 'locked', -- locked, unlocked, completed
            stars INTEGER DEFAULT 0,       -- 0, 1, 2, 3
            best_score REAL DEFAULT 0.0,
            attempts_count INTEGER DEFAULT 0,
            completed_at TIMESTAMP,
            UNIQUE(student_id, level_id),
            FOREIGN KEY(student_id) REFERENCES students(id)
        );
        """)
        
        # Lesson progress table
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS lesson_progress (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id INTEGER NOT NULL,
            level_id INTEGER NOT NULL,
            lesson_id TEXT NOT NULL,
            completed INTEGER DEFAULT 0,
            hints_used INTEGER DEFAULT 0,
            code_submitted TEXT,
            completed_at TIMESTAMP,
            status TEXT DEFAULT 'not_started', -- 'not_started', 'started', 'participated', 'completed'
            first_started_at TIMESTAMP,
            last_activity_at TIMESTAMP,
            attempts_count INTEGER DEFAULT 0,
            time_spent_seconds INTEGER DEFAULT 0,
            attendance_verified INTEGER DEFAULT 0,
            mastery_status TEXT DEFAULT 'learning', -- 'learning', 'proficient', 'mastered'
            UNIQUE(student_id, level_id, lesson_id),
            FOREIGN KEY(student_id) REFERENCES students(id)
        );
        """)

        # Granular student lesson activity audit log
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS lesson_activity_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id INTEGER NOT NULL,
            level_id INTEGER NOT NULL,
            lesson_id TEXT NOT NULL,
            activity_type TEXT NOT NULL, -- 'lesson_opened', 'code_run', 'hint_requested', 'lesson_completed', 'attendance_marked'
            details TEXT,
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(student_id) REFERENCES students(id)
        );
        """)
        
        # Test submissions & history table
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS test_results (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id INTEGER NOT NULL,
            level_id INTEGER NOT NULL,
            score_percentage REAL NOT NULL,
            passed INTEGER NOT NULL,
            accuracy REAL NOT NULL,
            hints_penalty INTEGER DEFAULT 0,
            time_taken_seconds INTEGER DEFAULT 0,
            weak_topics TEXT DEFAULT '[]', -- JSON string list
            answers_json TEXT DEFAULT '{}',
            timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(student_id) REFERENCES students(id)
        );
        """)
        
        # Teacher custom questions table
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS custom_questions (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            level_id INTEGER NOT NULL,
            topic TEXT NOT NULL,
            question_type TEXT NOT NULL,
            prompt TEXT NOT NULL,
            code_snippet TEXT,
            options_json TEXT DEFAULT '[]',
            correct_answer TEXT NOT NULL,
            explanation TEXT NOT NULL,
            starter_code TEXT,
            test_cases_json TEXT DEFAULT '[]',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        );
        """)
        
        # Certificates table
        cursor.execute("""
        CREATE TABLE IF NOT EXISTS certificates (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            student_id INTEGER NOT NULL,
            certificate_type TEXT NOT NULL, -- 'Beginner', 'Intermediate', 'Advanced', 'GrandMaster'
            issued_date TEXT NOT NULL,
            verification_hash TEXT UNIQUE NOT NULL,
            FOREIGN KEY(student_id) REFERENCES students(id)
        );
        """)

        # Perform safe, backward-compatible migrations for existing databases
        migrate_existing_schema(cursor)

def migrate_existing_schema(cursor):
    """Safely adds missing columns to lesson_progress if migrating from older versions."""
    cursor.execute("PRAGMA table_info(lesson_progress);")
    existing_cols = {row["name"] for row in cursor.fetchall()}
    
    needed_cols = [
        ("status", "TEXT DEFAULT 'not_started'"),
        ("first_started_at", "TIMESTAMP"),
        ("last_activity_at", "TIMESTAMP"),
        ("attempts_count", "INTEGER DEFAULT 0"),
        ("time_spent_seconds", "INTEGER DEFAULT 0"),
        ("attendance_verified", "INTEGER DEFAULT 0"),
        ("mastery_status", "TEXT DEFAULT 'learning'")
    ]
    
    for col_name, col_def in needed_cols:
        if col_name not in existing_cols:
            cursor.execute(f"ALTER TABLE lesson_progress ADD COLUMN {col_name} {col_def};")
            
    # Normalize existing completed rows
    cursor.execute("""
        UPDATE lesson_progress
        SET status = 'completed',
            mastery_status = CASE WHEN hints_used = 0 THEN 'mastered' ELSE 'proficient' END
        WHERE completed = 1 AND (status IS NULL OR status = 'not_started');
    """)

if __name__ == "__main__":
    init_db()
    print("Database initialized successfully at:", DB_PATH)
