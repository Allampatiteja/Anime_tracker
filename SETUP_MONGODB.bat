@echo off
REM MongoDB Setup Helper for Anime App
REM This script helps you set up MongoDB for development

echo.
echo ====================================
echo MongoDB Setup for Anime App
echo ====================================
echo.

echo Choose your setup option:
echo.
echo 1 - MongoDB Atlas (Cloud - Free, Recommended)
echo 2 - Docker (Local MongoDB in container)
echo 3 - Local MongoDB (Windows Install)
echo 4 - View setup guide
echo.

set /p choice="Enter your choice (1-4): "

if "%choice%"=="1" (
    echo.
    echo MongoDB Atlas Setup Steps:
    echo 1. Go to https://www.mongodb.com/cloud/atlas
    echo 2. Create free account
    echo 3. Create a free cluster
    echo 4. Create database user (username: animeapp_user)
    echo 5. Whitelist your IP (or 0.0.0.0/0 for anywhere)
    echo 6. Get connection string
    echo 7. Add connection string to server\.env as MONGODB_URI
    echo.
    echo After getting connection string:
    echo - Open server\.env
    echo - Paste it as MONGODB_URI value
    echo - Restart backend with: npm start
    echo.
    pause
    start https://www.mongodb.com/cloud/atlas
    exit /b
)

if "%choice%"=="2" (
    echo.
    echo Starting MongoDB with Docker...
    echo.
    
    docker run -d -p 27017:27017 --name anime_mongo -e MONGO_INITDB_ROOT_USERNAME=animeapp_user -e MONGO_INITDB_ROOT_PASSWORD=AniMeApp@2025 mongo:latest
    
    if %errorlevel% equ 0 (
        echo.
        echo ✓ MongoDB container started successfully!
        echo.
        echo Connection string to add to server\.env:
        echo mongodb://animeapp_user:AniMeApp@2025@localhost:27017/anime_tracker?authSource=admin
        echo.
        echo Next steps:
        echo 1. Open server\.env
        echo 2. Set MONGODB_URI to the connection string above
        echo 3. Save the file
        echo 4. Restart backend server (npm start)
        echo.
        echo To stop MongoDB later: docker stop anime_mongo
        echo To start MongoDB later: docker start anime_mongo
    ) else (
        echo.
        echo ✗ Failed to start MongoDB container
        echo Make sure Docker Desktop is installed and running
        echo Download from: https://www.docker.com/products/docker-desktop
    )
    echo.
    pause
    exit /b
)

if "%choice%"=="3" (
    echo.
    echo Local MongoDB Setup Instructions:
    echo.
    echo 1. Download MongoDB Community Edition from:
    echo    https://www.mongodb.com/try/download/community
    echo.
    echo 2. Run the MSI installer
    echo.
    echo 3. Choose "Install MongoDB as a Windows Service"
    echo.
    echo 4. MongoDB will auto-start. To verify:
    echo    PowerShell: Get-Service MongoDB
    echo.
    echo 5. After installation, add this to server\.env:
    echo    MONGODB_URI=mongodb://localhost:27017/anime_tracker
    echo.
    echo 6. Restart backend server (npm start)
    echo.
    pause
    exit /b
)

if "%choice%"=="4" (
    echo.
    echo Opening MongoDB Setup Guide...
    echo.
    start notepad MONGODB_SETUP.md
    exit /b
)

echo Invalid choice. Please run again and select 1-4.
pause
