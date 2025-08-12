@echo off
echo Starting School Management System Services...
echo.

echo 1. Starting MongoDB (if Docker is available)...
docker-compose up -d mongodb
if %errorlevel% neq 0 (
    echo MongoDB failed to start. Please make sure Docker is running.
    echo You can also install MongoDB locally and run: mongod
    pause
    exit /b 1
)

echo.
echo 2. Waiting for MongoDB to be ready...
timeout /t 5 /nobreak >nul

echo.
echo 3. Starting Backend...
cd back-end
start "Backend Server" cmd /k "npm run dev"
cd ..

echo.
echo 4. Starting Frontend (in new terminal)...
cd front-end
start "Frontend" cmd /k "npm start"
cd ..

echo.
echo Services are starting up...
echo - Backend: http://localhost:5000
echo - Frontend: http://localhost:3000
echo - Health Check: http://localhost:5000/health
echo.
echo Press any key to exit this script (services will continue running)
pause >nul 