# 🐳 Docker Setup Guide

## Yêu cầu hệ thống

### Windows
- Docker Desktop for Windows
- WSL2 (Windows Subsystem for Linux 2) - khuyến nghị
- Git Bash hoặc PowerShell

### macOS
- Docker Desktop for Mac

### Linux
- Docker Engine
- Docker Compose

## Cài đặt Docker

### Windows
1. Tải Docker Desktop từ [docker.com](https://www.docker.com/products/docker-desktop)
2. Cài đặt và khởi động Docker Desktop
3. Đảm bảo WSL2 được bật (Settings > General > Use WSL 2)

### macOS
1. Tải Docker Desktop từ [docker.com](https://www.docker.com/products/docker-desktop)
2. Cài đặt và khởi động Docker Desktop

### Linux (Ubuntu/Debian)
```bash
# Cài đặt Docker Engine
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Cài đặt Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Thêm user vào docker group
sudo usermod -aG docker $USER
```

## Chạy dự án

### Bước 1: Clone repository
```bash
git clone https://github.com/sangdqhe176316/school-manage-system.git
cd school-manage-system
```

### Bước 2: Kiểm tra Docker
```bash
# Kiểm tra Docker version
docker --version
docker-compose --version

# Kiểm tra Docker daemon
docker info
```

### Bước 3: Chạy ứng dụng
```bash
# Chạy tất cả services trong background
docker-compose up -d

# Hoặc chạy và xem logs real-time
docker-compose up
```

### Bước 4: Kiểm tra services
```bash
# Xem trạng thái các containers
docker-compose ps

# Xem logs
docker-compose logs
```

## Truy cập ứng dụng

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **MongoDB**: localhost:27017

## Quản lý Docker

### Xem containers đang chạy
```bash
docker ps
docker-compose ps
```

### Xem logs
```bash
# Tất cả services
docker-compose logs

# Service cụ thể
docker-compose logs backend
docker-compose logs frontend
docker-compose logs mongodb

# Follow logs real-time
docker-compose logs -f backend
```

### Restart services
```bash
# Restart tất cả
docker-compose restart

# Restart service cụ thể
docker-compose restart backend
docker-compose restart frontend
```

### Dừng ứng dụng
```bash
# Dừng services (giữ containers)
docker-compose stop

# Dừng và xóa containers
docker-compose down

# Dừng, xóa containers và volumes (dữ liệu sẽ bị mất)
docker-compose down -v
```

### Xóa tất cả
```bash
# Xóa containers, networks, images
docker-compose down --rmi all

# Xóa tất cả (cẩn thận!)
docker system prune -a
```

## Troubleshooting

### Lỗi port đã được sử dụng
```bash
# Kiểm tra port nào đang được sử dụng
netstat -tulpn | grep :3000
netstat -tulpn | grep :5000

# Kill process sử dụng port
sudo kill -9 <PID>
```

### Lỗi MongoDB connection
```bash
# Kiểm tra MongoDB container
docker logs school_mongodb

# Restart MongoDB
docker-compose restart mongodb

# Kiểm tra network
docker network ls
docker network inspect school-management-system_school_network
```

### Lỗi build
```bash
# Xóa images cũ và build lại
docker-compose down
docker-compose build --no-cache
docker-compose up
```

### Lỗi permission (Linux)
```bash
# Thêm user vào docker group
sudo usermod -aG docker $USER

# Logout và login lại
# Hoặc chạy
newgrp docker
```

## Cấu trúc Docker

```
school-management-system/
├── docker-compose.yml          # Multi-container setup
├── back-end/
│   ├── Dockerfile             # Backend container
│   └── init-mongo.js          # Database initialization
├── front-end/
│   ├── Dockerfile             # Frontend container
│   └── nginx.conf             # Nginx configuration
└── .gitignore                 # Git ignore rules
```

## Environment Variables

### Backend
- `NODE_ENV`: development/production
- `PORT`: 5000
- `MONGODB_URI`: MongoDB connection string

### MongoDB
- `MONGO_INITDB_ROOT_USERNAME`: admin
- `MONGO_INITDB_ROOT_PASSWORD`: password123
- `MONGO_INITDB_DATABASE`: school_management

## Performance Tips

- Sử dụng `docker-compose up -d` để chạy background
- Sử dụng `docker-compose logs -f` để theo dõi logs
- Restart services thay vì rebuild khi có thay đổi code
- Sử dụng volumes để persist data

## Security Notes

- Đổi password MongoDB trong production
- Sử dụng environment variables cho sensitive data
- Không expose MongoDB port ra ngoài trong production
- Sử dụng Docker secrets cho production 