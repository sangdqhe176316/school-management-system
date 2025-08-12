@echo off
echo ========================================
echo    School Management System
echo    Docker Startup Script
echo ========================================
echo.

echo Checking Docker status...
docker info >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Docker is not running!
    echo Please start Docker Desktop and try again.
    pause
    exit /b 1
)

echo Docker is running. Starting services...
echo.

echo Building and starting containers...
docker-compose up -d --build

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo    Services started successfully!
    echo ========================================
    echo.
    echo Frontend: http://localhost:3000
    echo Backend API: http://localhost:5000
    echo MongoDB: localhost:27017
    echo.
    echo To view logs: docker-compose logs -f
    echo To stop services: docker-compose down
    echo.
) else (
    echo.
    echo ERROR: Failed to start services!
    echo Check the error messages above.
    echo.
)

pause 