@echo off
title Tryme AI - Push to GitHub
echo ===================================================
echo   Tryme AI - Git Push automation helper script
echo ===================================================
echo.

:: Verify if Git is installed
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed or not configured in your system PATH.
    echo.
    echo Please follow these quick steps to resolve this:
    echo 1. Download and install Git for Windows from:
    echo    https://git-scm.com/download/win
    echo 2. Run the installer (keep all default options).
    echo 3. Restart this terminal and run this script again.
    echo.
    pause
    exit /b 1
)

echo [Step 1 of 4] Checking/Initializing Local Git Repository...
if not exist .git (
    git init
    echo Local Git repository initialized.
) else (
    echo Local Git repository already exists.
)
echo.

echo [Step 2 of 4] Committing files locally...
git add .
:: Check if there are changes to commit
git status | findstr /i "nothing to commit" >nul
if %errorlevel% eq 0 (
    echo No changes found to commit.
) else (
    git commit -m "feat: initial release of Tryme AI website"
    echo Changes committed.
)
echo.

echo [Step 3 of 4] Connecting to GitHub...
echo Before proceeding, please:
echo 1. Go to https://github.com and log in.
echo 2. Click "New" to create a new repository.
echo 3. Set Name to "tryme-ai" (keep it empty, do NOT add README, LICENSE, or .gitignore).
echo 4. Copy the repository URL (should end in .git).
echo.

:url_input
set /p REPO_URL="Paste your GitHub Repository URL here: "
if "%REPO_URL%"=="" (
    echo [ERROR] Repository URL cannot be empty! Please paste a valid URL.
    goto url_input
)

:: Set branch name to main and add origin
git branch -M main
git remote remove origin >nul 2>&1
git remote add origin %REPO_URL%
echo Connected local repository to: %REPO_URL%
echo.

echo [Step 4 of 4] Pushing code to GitHub...
echo (You may be prompted by GitHub to log in or enter credentials)
echo.
git push -u origin main

if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Failed to push code to GitHub. 
    echo Please verify that:
    echo - The repository URL is correct.
    echo - You have write access/permissions.
    echo - The GitHub repository is completely empty.
    echo.
    pause
    exit /b 1
)

echo.
echo ===================================================
echo [SUCCESS] Your code is now live on GitHub!
echo ===================================================
echo.
echo NEXT STEPS ON RENDER:
echo 1. Go to https://dashboard.render.com/
echo 2. Click "New +" -> "Web Service"
echo 3. Connect your GitHub account and select your 'tryme-ai' repository.
echo 4. Set the following settings:
echo    - Build Command: npm install && npm run build
echo    - Start Command: npm run start
echo 5. In "Advanced" -> "Environment Variables", add:
echo    - Key: MONGODB_URI  Value: (your Atlas connection string)
echo    - Key: MONGODB_DB   Value: tryme_ai
echo 6. Click "Create Web Service" to deploy!
echo.
pause
