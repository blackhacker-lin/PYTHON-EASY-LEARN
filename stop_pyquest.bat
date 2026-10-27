@echo off
title Stop PyQuest
color 0E
cls

echo ========================================================
echo               STOPPING PYQUEST SERVICES
echo ========================================================
echo.

echo [1/2] Stopping Backend on port 8001...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":8001" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
)

echo [2/2] Stopping Frontend on port 5173...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr ":5173" ^| findstr "LISTENING"') do (
    taskkill /F /PID %%a >nul 2>&1
)

echo [3/3] Stopping Cloudflare Tunnel if running...
taskkill /F /IM cloudflared.exe >nul 2>&1

echo.
echo [OK] PyQuest services have been safely stopped.
echo.
pause
