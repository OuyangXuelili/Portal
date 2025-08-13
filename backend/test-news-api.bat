@echo off
echo 🚀 Starting News API Tests...
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed or not in PATH
    pause
    exit /b 1
)

echo ✅ Node.js is available

REM Check if server is running
echo 🔍 Checking if server is running...
curl -s http://localhost:5000/api/health >nul 2>&1
if errorlevel 1 (
    echo ❌ Server is not running on port 5000
    echo Please start the server first: npm run dev
    pause
    exit /b 1
)

echo ✅ Server is running

echo.
echo 🧪 Running API tests...
echo.

node test/newsAPI.test.js

echo.
echo 📖 API Documentation available at: docs/NEWS_API.md
echo.
pause
