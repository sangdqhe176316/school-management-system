# Troubleshooting Guide

## Common Issues and Solutions

### 1. "Error fetching classes: Request failed with status code 500"

This error typically occurs when the backend cannot connect to MongoDB or there are route conflicts.

**Solutions:**

#### Option A: Use Docker (Recommended)
```bash
# Start MongoDB using Docker
docker-compose up -d mongodb

# Start the backend
cd back-end
npm run dev

# Start the frontend (in another terminal)
cd front-end
npm start
```

#### Option B: Install MongoDB Locally
1. Download and install MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Start MongoDB service:
   ```bash
   # Windows
   net start MongoDB
   
   # Or run manually
   mongod
   ```

#### Option C: Use the provided scripts
- **Windows**: Double-click `start-services.bat`
- **PowerShell**: Run `.\start-services.ps1`

### 2. Backend Connection Issues

**Check if backend is running:**
- Visit: http://localhost:5000/health
- Should show: `{"success":true,"message":"Server is running","mongodb":"connected"}`

**If backend shows "mongodb":"disconnected":**
- MongoDB is not running
- Check Docker status or MongoDB service

### 3. Route Conflicts Fixed

The main issue was in `back-end/src/routers/classRoutes.js`:
- **Before**: `/all` route was defined after `/:id` route
- **After**: `/all` route is now defined before `/:id` route

This prevents `/api/classes/all` from being treated as an ID parameter.

### 4. Environment Configuration

**Backend config.env:**
```
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://admin:password123@localhost:27017/school_management?authSource=admin
```

**If using local MongoDB without authentication:**
```
MONGODB_URI=mongodb://localhost:27017/school_management
```

### 5. Port Conflicts

**Backend port 5000 already in use:**
```bash
# Windows - find process using port 5000
netstat -ano | findstr :5000

# Kill the process
taskkill /PID <PID> /F
```

**Frontend port 3000 already in use:**
```bash
# Windows - find process using port 3000
netstat -ano | findstr :3000

# Kill the process
taskkill /PID <PID> /F
```

### 6. Dependencies Issues

**Backend:**
```bash
cd back-end
npm install
```

**Frontend:**
```bash
cd front-end
npm install
```

### 7. Database Initialization

The system will automatically create the database and collections when you first add data.

**Manual database check:**
```bash
# Connect to MongoDB
mongosh mongodb://localhost:27017/school_management

# List collections
show collections

# Check if classes exist
db.classes.find()
```

### 8. Network Issues

**CORS errors:**
- Backend has CORS enabled
- Frontend should be on http://localhost:3000
- Backend should be on http://localhost:5000

**Firewall issues:**
- Allow Node.js and MongoDB through Windows Firewall
- Check antivirus software blocking connections

## Quick Start Commands

```bash
# 1. Start MongoDB (Docker)
docker-compose up -d mongodb

# 2. Start Backend
cd back-end
npm run dev

# 3. Start Frontend (new terminal)
cd front-end
npm start
```

## Health Check Endpoints

- **Backend Health**: http://localhost:5000/health
- **API Base**: http://localhost:5000/api
- **Frontend**: http://localhost:3000

## Still Having Issues?

1. Check the console logs in both frontend and backend terminals
2. Verify MongoDB is running and accessible
3. Ensure all dependencies are installed
4. Check if ports are available
5. Try restarting all services

## Support

If you continue to experience issues, please check:
- Node.js version (recommended: 16+)
- MongoDB version (recommended: 5.0+)
- Docker version (if using Docker)
- Operating system compatibility 