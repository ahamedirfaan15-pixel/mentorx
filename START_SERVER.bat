@echo off
echo ===================================================
echo   MENTORIX SERVER STARTER - FAST FIX
echo ===================================================
echo.
echo [1/3] Checking environment...
cd backend
if %errorlevel% neq 0 (
    echo ERROR: Could not find 'backend' folder.
    pause
    exit /b
)

echo [2/3] Installing dependencies (just in case)...
call npm install
call npm install cors dotenv express

echo.
echo [3/3] STARTING SERVER...
echo.
echo Don't close this window! The server must stay open.
echo.
echo When you see "Server running on port 3000", go to your browser and refresh.
echo.
npm start
pause
