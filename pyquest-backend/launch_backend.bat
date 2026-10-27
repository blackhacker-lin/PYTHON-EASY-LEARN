@echo off
title PyQuest Backend (Port 8001)
color 0A
cd /d "%~dp0"
echo ========================================================
echo             PYQUEST BACKEND (FastAPI)
echo ========================================================
echo Directory: %CD%
echo URL:       http://127.0.0.1:8001
echo.
python -m uvicorn app.main:app --host 0.0.0.0 --port 8001
echo.
echo [INFO] Backend process exited.
pause
