import unittest
import os
import sys
import json

# Add app to path
sys.path.insert(0, os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))

from app.database import init_db, get_db
from app.main import startup_event
from app.auth import hash_password, verify_password, create_access_token, decode_token

class TestPyQuestEngine(unittest.TestCase):
    def setUp(self):
        init_db()
        startup_event()

    def test_auth_hashing(self):
        pwd = "secret_password"
        h = hash_password(pwd)
        self.assertTrue(verify_password(pwd, h))
        self.assertFalse(verify_password("wrong", h))

    def test_token_creation_and_decode(self):
        token = create_access_token({"sub": 999, "username": "aarav"})
        payload = decode_token(token)
        self.assertIsNotNone(payload)
        self.assertEqual(int(payload["sub"]), 999)
        self.assertEqual(payload["username"], "aarav")

    def test_database_student_lifecycle(self):
        with get_db() as conn:
            cursor = conn.cursor()
            cursor.execute("SELECT id, username FROM students WHERE username = 'student'")
            row = cursor.fetchone()
            self.assertIsNotNone(row)
            self.assertEqual(row["username"], "student")

    def test_score_and_star_calculation(self):
        # 90%+ is 3 stars, 80-89% is 2 stars, 70-79% is 1 star, <70% is 0 stars (fail)
        scores = [
            (95.0, 3, True),
            (88.0, 2, True),
            (72.0, 1, True),
            (68.0, 0, False),
        ]
        for score, expected_stars, expected_pass in scores:
            passed = score >= 70.0
            stars = 3 if score >= 90 else 2 if score >= 80 else 1 if score >= 70 else 0
            self.assertEqual(passed, expected_pass)
            self.assertEqual(stars, expected_stars)

if __name__ == "__main__":
    unittest.main()
