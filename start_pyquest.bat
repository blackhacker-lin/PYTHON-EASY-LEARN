@echo off
title PyQuest Launcher
color 0B
cls

echo ========================================================
echo           PYQUEST - PYTHON LEARNING ADVENTURE
echo ========================================================
echo.
echo [1/3] Starting PyQuest Backend on port 8001...
start "PyQuest Backend" "%~dp0pyquest-backend\launch_backend.bat"

echo [2/3] Starting PyQuest Frontend on port 5173...
start "PyQuest Frontend" "%~dp0pyquest-frontend\launch_frontend.bat"

echo [3/3] Opening PyQuest in your browser...
ping 127.0.0.1 -n 4 >nul
start http://localhost:5173

echo.
echo ========================================================
echo  [SUCCESS] PyQuest is now RUNNING!
echo.
echo  - Frontend Web App: http://localhost:5173
echo  - Backend API:      http://127.0.0.1:8001
echo.
echo  Keep this window open while learning.
echo  Press any key below to STOP PyQuest and close servers.
echo ========================================================
echo.
pause

echo.
echo Stopping PyQuest services...
call "%~dp0stop_pyquest.bat"
