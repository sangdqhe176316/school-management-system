#!/bin/bash

echo "🚀 Building School Management System..."

# Build backend
echo "📦 Building Backend..."
cd back-end
npm install
cd ..

# Build frontend
echo "📦 Building Frontend..."
cd front-end
npm install
cd ..

# Build Docker images
echo "🐳 Building Docker Images..."
docker-compose build

echo "✅ Build completed successfully!"
echo ""
echo "To run the system:"
echo "  docker-compose up"
echo ""
echo "To run in background:"
echo "  docker-compose up -d" 