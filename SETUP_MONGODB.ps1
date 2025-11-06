# MongoDB Setup Helper for Anime App
# Run from PowerShell: .\SETUP_MONGODB.ps1

Write-Host ""
Write-Host "====================================" -ForegroundColor Cyan
Write-Host "MongoDB Setup for Anime App" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Choose your setup option:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1 - MongoDB Atlas (Cloud - Free, Recommended)" -ForegroundColor Green
Write-Host "2 - Docker (Local MongoDB in container)" -ForegroundColor Green
Write-Host "3 - Local MongoDB (Windows Install)" -ForegroundColor Green
Write-Host "4 - View setup guide" -ForegroundColor Green
Write-Host "5 - Test connection to existing MongoDB" -ForegroundColor Green
Write-Host ""

$choice = Read-Host "Enter your choice (1-5)"

switch ($choice) {
    "1" {
        Write-Host ""
        Write-Host "Opening MongoDB Atlas..." -ForegroundColor Cyan
        Write-Host ""
        Write-Host "Setup Steps:" -ForegroundColor Yellow
        Write-Host "1. Go to https://www.mongodb.com/cloud/atlas" -ForegroundColor White
        Write-Host "2. Create free account" -ForegroundColor White
        Write-Host "3. Create a free cluster" -ForegroundColor White
        Write-Host "4. Create database user (username: animeapp_user)" -ForegroundColor White
        Write-Host "5. Whitelist your IP (or 0.0.0.0/0 for anywhere)" -ForegroundColor White
        Write-Host "6. Get connection string" -ForegroundColor White
        Write-Host "7. Add connection string to server\.env as MONGODB_URI" -ForegroundColor White
        Write-Host ""
        Write-Host "After getting connection string:" -ForegroundColor Cyan
        Write-Host "- Edit: server\.env" -ForegroundColor White
        Write-Host "- Paste connection string as MONGODB_URI" -ForegroundColor White
        Write-Host "- Restart backend with: npm start" -ForegroundColor White
        Write-Host ""
        Start-Process "https://www.mongodb.com/cloud/atlas"
        break
    }
    "2" {
        Write-Host ""
        Write-Host "Starting MongoDB with Docker..." -ForegroundColor Cyan
        Write-Host ""
        
        # Check if Docker is running
        try {
            docker ps | Out-Null
        } catch {
            Write-Host "❌ Docker is not running. Please start Docker Desktop." -ForegroundColor Red
            Read-Host "Press Enter to exit"
            exit
        }

        # Check if container already exists
        $container = docker ps -a -q -f name=anime_mongo
        if ($container) {
            Write-Host "Container 'anime_mongo' already exists. Starting it..." -ForegroundColor Yellow
            docker start anime_mongo
        } else {
            Write-Host "Creating new MongoDB container..." -ForegroundColor Yellow
            docker run -d -p 27017:27017 --name anime_mongo `
              -e MONGO_INITDB_ROOT_USERNAME=animeapp_user `
              -e MONGO_INITDB_ROOT_PASSWORD=AniMeApp@2025 `
              mongo:latest
        }
        
        Start-Sleep -Seconds 3
        
        if ($LASTEXITCODE -eq 0) {
            Write-Host ""
            Write-Host "✅ MongoDB container is ready!" -ForegroundColor Green
            Write-Host ""
            Write-Host "Connection string to add to server\.env:" -ForegroundColor Cyan
            Write-Host "mongodb://animeapp_user:AniMeApp@2025@localhost:27017/anime_tracker?authSource=admin" -ForegroundColor White
            Write-Host ""
            Write-Host "Next steps:" -ForegroundColor Yellow
            Write-Host "1. Open server\.env file" -ForegroundColor White
            Write-Host "2. Set MONGODB_URI to the connection string above" -ForegroundColor White
            Write-Host "3. Save the file" -ForegroundColor White
            Write-Host "4. Restart backend server (cd server && npm start)" -ForegroundColor White
            Write-Host ""
            Write-Host "Useful commands:" -ForegroundColor Cyan
            Write-Host "  Stop MongoDB:    docker stop anime_mongo" -ForegroundColor Gray
            Write-Host "  Start MongoDB:   docker start anime_mongo" -ForegroundColor Gray
            Write-Host "  Remove MongoDB:  docker rm anime_mongo" -ForegroundColor Gray
            Write-Host "  View logs:       docker logs anime_mongo" -ForegroundColor Gray
        } else {
            Write-Host ""
            Write-Host "❌ Failed to start MongoDB container" -ForegroundColor Red
            Write-Host "Make sure Docker Desktop is running" -ForegroundColor Yellow
            Write-Host "Download from: https://www.docker.com/products/docker-desktop" -ForegroundColor Yellow
        }
        break
    }
    "3" {
        Write-Host ""
        Write-Host "Local MongoDB Setup Instructions:" -ForegroundColor Cyan
        Write-Host ""
        Write-Host "1. Download MongoDB Community Edition from:" -ForegroundColor Yellow
        Write-Host "   https://www.mongodb.com/try/download/community" -ForegroundColor White
        Write-Host ""
        Write-Host "2. Run the MSI installer" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "3. Choose 'Install MongoDB as a Windows Service'" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "4. After installation, add this to server\.env:" -ForegroundColor Yellow
        Write-Host "   MONGODB_URI=mongodb://localhost:27017/anime_tracker" -ForegroundColor White
        Write-Host ""
        Write-Host "5. Restart backend server (npm start)" -ForegroundColor Yellow
        Write-Host ""
        Write-Host "Verify installation:" -ForegroundColor Cyan
        Write-Host "  Get-Service MongoDB" -ForegroundColor Gray
        break
    }
    "4" {
        Write-Host ""
        Write-Host "Opening MongoDB Setup Guide..." -ForegroundColor Cyan
        Write-Host ""
        notepad "MONGODB_SETUP.md"
        break
    }
    "5" {
        Write-Host ""
        Write-Host "Testing MongoDB connection..." -ForegroundColor Cyan
        Write-Host ""
        
        # Try connecting to local MongoDB first
        Write-Host "Attempting to connect to localhost:27017..." -ForegroundColor Yellow
        
        # Check if MongoDB is accessible using mongosh if available
        try {
            # Try with mongosh (newer MongoDB)
            mongosh "mongodb://localhost:27017" --eval "db.adminCommand('ping')" 2>$null | Out-Null
            if ($LASTEXITCODE -eq 0) {
                Write-Host "✅ Successfully connected to local MongoDB!" -ForegroundColor Green
                Write-Host ""
                Write-Host "Connection string for server\.env:" -ForegroundColor Cyan
                Write-Host "mongodb://localhost:27017/anime_tracker" -ForegroundColor White
                break
            }
        } catch { }
        
        # Try with mongo (older MongoDB)
        try {
            mongo --eval "db.adminCommand('ping')" 2>$null | Out-Null
            if ($LASTEXITCODE -eq 0) {
                Write-Host "✅ Successfully connected to local MongoDB!" -ForegroundColor Green
                Write-Host ""
                Write-Host "Connection string for server\.env:" -ForegroundColor Cyan
                Write-Host "mongodb://localhost:27017/anime_tracker" -ForegroundColor White
                break
            }
        } catch { }
        
        # Check Docker container
        Write-Host "Attempting to connect to Docker MongoDB..." -ForegroundColor Yellow
        try {
            docker exec anime_mongo mongosh -u animeapp_user -p AniMeApp@2025 --authenticationDatabase admin --eval "db.adminCommand('ping')" 2>$null | Out-Null
            if ($LASTEXITCODE -eq 0) {
                Write-Host "✅ Successfully connected to Docker MongoDB!" -ForegroundColor Green
                Write-Host ""
                Write-Host "Connection string for server\.env:" -ForegroundColor Cyan
                Write-Host "mongodb://animeapp_user:AniMeApp@2025@localhost:27017/anime_tracker?authSource=admin" -ForegroundColor White
                break
            }
        } catch { }
        
        Write-Host ""
        Write-Host "❌ Could not connect to MongoDB" -ForegroundColor Red
        Write-Host ""
        Write-Host "Make sure MongoDB is running:" -ForegroundColor Yellow
        Write-Host "- Docker: docker start anime_mongo" -ForegroundColor Gray
        Write-Host "- Windows Service: Get-Service MongoDB | Start-Service" -ForegroundColor Gray
        break
    }
    default {
        Write-Host ""
        Write-Host "Invalid choice. Please run again and select 1-5." -ForegroundColor Red
    }
}

Write-Host ""
Read-Host "Press Enter to exit"
