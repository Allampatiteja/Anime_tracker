@echo off
echo ========================================
echo  Anime ^& TV Series Tracker
echo ========================================
echo.

echo Checking Node.js...
node --version > nul 2>&1
if errorlevel 1 (
    echo Error: Node.js not found. Please install Node.js first.
    pause
    exit /b 1
)

echo Node.js found!
echo.

echo Installing dependencies...
if not exist "node_modules\" (
    echo Installing root dependencies...
    call npm install
)

if not exist "client\node_modules\" (
    echo Installing client dependencies...
    cd client
    call npm install
    cd ..
)

echo.
echo Starting Backend Server...
start "Backend Server" cmd /k "node server/index.js"

timeout /t 3 /nobreak > nul

echo Starting Frontend...
cd client
start "Frontend" cmd /k "npm start"
cd ..

echo.
echo ========================================
echo  Application Started!
echo ========================================
echo.
echo Frontend: http://localhost:3000
echo Backend:  http://localhost:5001/api
echo.
echo Note: Running in MOCK MODE
echo Sample data available for testing
echo.
pause
