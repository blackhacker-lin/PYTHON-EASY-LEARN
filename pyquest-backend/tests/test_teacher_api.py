import sys
import os
import unittest
from fastapi.testclient import TestClient

# Ensure backend root is on python path
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.main import app

class TestTeacherApiAndFlow(unittest.TestCase):
    def test_complete_teacher_workflow(self):
        with TestClient(app) as client:
            # 1. Student login
            student_res = client.post("/api/auth/login", json={"username": "student", "password": "python123"})
            self.assertEqual(student_res.status_code, 200)
            student_token = student_res.json()["access_token"]

            # 2. Verify student CANNOT access teacher manuals or dashboard (Role Enforcement)
            forbidden_res = client.get("/api/teacher/manuals", headers={"Authorization": f"Bearer {student_token}"})
            self.assertEqual(forbidden_res.status_code, 403)

            forbidden_stud_res = client.get("/api/teacher/students", headers={"Authorization": f"Bearer {student_token}"})
            self.assertEqual(forbidden_stud_res.status_code, 403)

            # 3. Teacher login
            teacher_res = client.post("/api/auth/teacher/login", json={"username": "teacher", "password": "teach123"})
            self.assertEqual(teacher_res.status_code, 200)
            teacher_data = teacher_res.json()
            self.assertEqual(teacher_data["role"], "teacher")
            teacher_token = teacher_data["access_token"]

            headers = {"Authorization": f"Bearer {teacher_token}"}

            # 4. Teacher calls /api/teacher/students
            roster_res = client.get("/api/teacher/students", headers=headers)
            self.assertEqual(roster_res.status_code, 200)
            roster_data = roster_res.json()
            self.assertGreaterEqual(roster_data["total_students"], 1)
            student1 = roster_data["students"][0]

            # 5. Teacher calls /api/teacher/students/{id}/history
            history_res = client.get(f"/api/teacher/students/{student1['id']}/history", headers=headers)
            self.assertEqual(history_res.status_code, 200)
            hist_data = history_res.json()
            self.assertEqual(len(hist_data["lessons_history"]), 75)

            # 6. Teacher calls /api/teacher/manuals/coverage
            cov_res = client.get("/api/teacher/manuals/coverage", headers=headers)
            self.assertEqual(cov_res.status_code, 200)
            cov_data = cov_res.json()
            self.assertEqual(cov_data["complete_manuals_count"], 75)
            self.assertEqual(cov_data["coverage_percentage"], 100.0)

            # 7. Teacher retrieves exact lesson manual (1-1)
            m_res = client.get("/api/teacher/manuals/1-1", headers=headers)
            self.assertEqual(m_res.status_code, 200)
            m_data = m_res.json()
            self.assertEqual(m_data["lesson_id"], "1-1")
            self.assertEqual(m_data["level_id"], 1)
            self.assertIn("progressive_examples", m_data)
            self.assertIn("teaching_script", m_data)
            self.assertIn("coding_assessment", m_data)

            # 8. Student lesson tracking
            start_res = client.post("/api/progress/lesson/start", json={"level_id": 1, "lesson_id": "1-1"}, headers={"Authorization": f"Bearer {student_token}"})
            self.assertEqual(start_res.status_code, 200)

            interact_res = client.post("/api/progress/lesson/interact", json={"level_id": 1, "lesson_id": "1-1", "activity_type": "code_run", "details": "print('test')"}, headers={"Authorization": f"Bearer {student_token}"})
            self.assertEqual(interact_res.status_code, 200)

            # 9. Verify teacher view reflected update
            hist_after = client.get(f"/api/teacher/students/{student1['id']}/history", headers=headers).json()
            lsn_after = [l for l in hist_after["lessons_history"] if l["lesson_id"] == "1-1"][0]
            self.assertEqual(lsn_after["status"], "participated")

if __name__ == "__main__":
    unittest.main()
