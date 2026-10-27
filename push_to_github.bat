@echo off
title PyQuest - Push to GitHub
color 0B
cls

echo ========================================================
echo           PYQUEST -> GITHUB PUSH LAUNCHER
echo ========================================================
echo Repository: https://github.com/blackhacker-lin/PYTHON-EASY-LEARN.git
echo Branch:     main
echo.
cd /d "%~dp0"

echo [1/3] Checking Git Status...
git status --short

echo.
echo [2/3] Pushing commits to GitHub...
echo (If a browser window or credential prompt opens, please click Authorize/Sign in)
echo.
git push -u origin main

if %ERRORLEVEL% equ 0 (
    echo.
    echo ========================================================
    echo  [SUCCESS] Code successfully pushed to GitHub!
    echo  View repository:
    echo  https://github.com/blackhacker-lin/PYTHON-EASY-LEARN
    echo ========================================================
) else (
    echo.
    echo ========================================================
    echo  [NOTE] Authentication required.
    echo  If prompted, sign in with your GitHub account:
    echo  Account: blackhacker-lin
    echo  Repository: PYTHON-EASY-LEARN
    echo ========================================================
)

echo.
pause
