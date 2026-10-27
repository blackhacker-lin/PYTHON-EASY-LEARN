@echo off
title PyQuest Frontend (Port 5173)
color 03
cd /d "%~dp0"
echo ========================================================
echo             PYQUEST FRONTEND (Vite React)
echo ========================================================
echo Directory: %CD%
echo URL:       http://localhost:5173
echo.
call npm run dev -- --host 0.0.0.0 --port 5173
echo.
echo [INFO] Frontend process exited.
pause
