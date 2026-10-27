@echo off
title PyQuest + Cloudflare Tunnel Launcher
color 0A
cls

echo ========================================================
echo           PYQUEST - WORLDWIDE ACCESS LAUNCHER
echo ========================================================
echo.
echo [1/3] Starting PyQuest Backend (Port 8001)...
start "PyQuest Backend" "%~dp0pyquest-backend\launch_backend.bat"

echo [2/3] Starting PyQuest Frontend (Port 5173)...
start "PyQuest Frontend" "%~dp0pyquest-frontend\launch_frontend.bat"

echo [3/3] Launching Cloudflare Tunnel...
del /q "%~dp0cloudflare.log" 2>nul
start /b cmd /c "cloudflared tunnel --url http://127.0.0.1:5173 > "%~dp0cloudflare.log" 2>&1"

echo.
echo Waiting for Cloudflare to assign your live public link (5-8 seconds)...
powershell -Command "$found = $false; for ($i = 0; $i -lt 15; $i++) { Start-Sleep -Seconds 1; if (Test-Path '%~dp0cloudflare.log') { $m = Select-String -Path '%~dp0cloudflare.log' -Pattern 'https://[a-zA-Z0-9-]+\.trycloudflare\.com'; if ($m) { $url = $m.Matches[0].Value; Set-Content -Path '%~dp0CLOUDFLARE_URL.txt' -Value $url; Write-Host ''; Write-Host '========================================================' -ForegroundColor Green; Write-Host '  [SUCCESS] YOUR LIVE CLOUDFLARE LINK IS READY:' -ForegroundColor Yellow; Write-Host '' ; Write-Host ('  ' + $url) -ForegroundColor Cyan; Write-Host ''; Write-Host '========================================================' -ForegroundColor Green; Start-Process $url; $found = $true; break } } } if (-not $found) { Write-Host '[INFO] Check cloudflare.log for your tunnel URL' }"

echo.
echo ========================================================
echo  PyQuest is RUNNING locally and worldwide online!
echo.
echo  - Local Web App:  http://localhost:5173
echo  - Backend API:    http://localhost:8001/api/health
echo  - Check link in:  %~dp0CLOUDFLARE_URL.txt
echo.
echo  Keep this window open while using PyQuest.
echo  Press any key to stop all PyQuest services.
echo ========================================================
echo.
pause

echo.
echo Stopping services...
call "%~dp0stop_pyquest.bat"
taskkill /F /IM cloudflared.exe 2>nul
