# School Management System

Ứng dụng web mini quản lý thông tin Học sinh – Phụ huynh và Lớp học theo yêu cầu bài kiểm tra Full-stack Developer.

## Tính năng chính

- **Quản lý Phụ huynh**: Thêm, xem thông tin phụ huynh
- **Quản lý Học sinh**: Thêm, xem thông tin học sinh với liên kết phụ huynh
- **Quản lý Lớp học**: Tạo và lên lịch lớp học theo tuần
- **Đăng ký lớp**: Đăng ký học sinh vào lớp với kiểm tra trùng lịch
- **Quản lý Subscription**: Khởi tạo và theo dõi gói học, buổi đã dùng/còn lại

## Cấu trúc Project

```
School/
├── back-end/                 # Backend Node.js + Express + MongoDB
│   ├── src/
│   │   ├── models/          # Database models
│   │   ├── controllers/     # Business logic
│   │   ├── routers/         # API routes
│   │   └── server.js        # Main server file
│   ├── Dockerfile           # Backend container
│   ├── package.json         # Backend dependencies
│   └── init-mongo.js        # Database initialization
├── front-end/               # Frontend React
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── App.js           # Main app component
│   │   └── index.js         # Entry point
│   ├── Dockerfile           # Frontend container
│   ├── nginx.conf           # Nginx configuration
│   └── package.json         # Frontend dependencies
├── docker-compose.yml       # Multi-container setup
└── README.md                # This file
```

## Database Schema

### Parents
- `id`: ObjectId (auto-generated)
- `name`: String (required)
- `phone`: String (required, unique)
- `email`: String (required, unique)
- `createdAt`, `updatedAt`: Timestamps

### Students
- `id`: ObjectId (auto-generated)
- `name`: String (required)
- `dob`: Date (required)
- `gender`: Enum ['male', 'female', 'other']
- `current_grade`: String (required)
- `parent_id`: ObjectId (reference to Parents)
- `createdAt`, `updatedAt`: Timestamps

### Classes
- `id`: ObjectId (auto-generated)
- `name`: String (required)
- `subject`: String (required)
- `day_of_week`: Enum ['monday', 'tuesday', ..., 'sunday']
- `time_slot`: String (required)
- `teacher_name`: String (required)
- `max_students`: Number (required, min: 1)
- `createdAt`, `updatedAt`: Timestamps

### ClassRegistrations
- `class_id`: ObjectId (reference to Classes)
- `student_id`: ObjectId (reference to Students)
- `createdAt`, `updatedAt`: Timestamps

### Subscriptions
- `id`: ObjectId (auto-generated)
- `student_id`: ObjectId (reference to Students)
- `package_name`: String (required)
- `start_date`: Date (required)
- `end_date`: Date (required)
- `total_sessions`: Number (required, min: 1)
- `used_sessions`: Number (default: 0)
- `createdAt`, `updatedAt`: Timestamps

## API Endpoints

### Parents
- `POST /api/parents` - Tạo phụ huynh mới
- `GET /api/parents/{id}` - Xem chi tiết phụ huynh
- `GET /api/parents` - Xem tất cả phụ huynh

### Students
- `POST /api/students` - Tạo học sinh mới
- `GET /api/students/{id}` - Xem chi tiết học sinh (bao gồm thông tin parent)
- `GET /api/students` - Xem tất cả học sinh

### Classes
- `POST /api/classes` - Tạo lớp mới
- `GET /api/classes?day={weekday}` - Danh sách lớp theo ngày
- `GET /api/classes/{id}` - Xem chi tiết lớp
- `GET /api/classes/all` - Xem tất cả lớp

### Class Registrations
- `POST /api/registrations/{class_id}/register` - Đăng ký học sinh vào lớp
- `GET /api/registrations/{class_id}/registrations` - Xem danh sách đăng ký của lớp
- `GET /api/registrations/students/{student_id}/registrations` - Xem danh sách đăng ký của học sinh

### Subscriptions
- `POST /api/subscriptions` - Khởi tạo gói học
- `PATCH /api/subscriptions/{id}/use` - Đánh dấu đã dùng 1 buổi
- `GET /api/subscriptions/{id}` - Xem trạng thái gói
- `GET /api/subscriptions/students/{student_id}/subscriptions` - Xem tất cả gói học của học sinh

## Cài đặt và Chạy

### Yêu cầu hệ thống
- Docker và Docker Compose
- Node.js 18+ (cho development)

### Chạy với Docker (Khuyến nghị)

1. **Clone project**
```bash
git clone <repository-url>
cd school-management-system
```

2. **Chạy toàn bộ hệ thống**
```bash
docker-compose up --build
```

3. **Truy cập ứng dụng**
- Frontend: http://localhost
- Backend API: http://localhost:5000
- MongoDB: localhost:27017

### Chạy Development

1. **Backend**
```bash
cd back-end
npm install
npm start
```

2. **Frontend**
```bash
cd front-end
npm install
npm start
```

3. **MongoDB**
```bash
# Sử dụng MongoDB local hoặc Docker
docker run -d -p 27017:27017 --name mongodb mongo:6.0
```

## Sample Data

Hệ thống tự động tạo dữ liệu mẫu khi khởi động:

- **2 Parents**: Nguyễn Văn A, Trần Thị B
- **3 Students**: Nguyễn Văn C, Trần Thị D, Lê Văn E
- **3 Classes**: Mathematics Advanced, English Conversation, Science Lab
- **2 Subscriptions**: Basic Package, Premium Package

## Ví dụ API Calls

### Tạo phụ huynh
```bash
curl -X POST http://localhost:5000/api/parents \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Nguyễn Văn X",
    "phone": "0901111111",
    "email": "nguyenvanx@email.com"
  }'
```

### Tạo học sinh
```bash
curl -X POST http://localhost:5000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Nguyễn Văn Y",
    "dob": "2012-03-15",
    "gender": "male",
    "current_grade": "Grade 3",
    "parent_id": "PARENT_ID_HERE"
  }'
```

### Tạo lớp học
```bash
curl -X POST http://localhost:5000/api/classes \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Physics Basic",
    "subject": "Physics",
    "day_of_week": "thursday",
    "time_slot": "3:00 PM - 4:30 PM",
    "teacher_name": "Dr. Hùng",
    "max_students": 18
  }'
```

### Đăng ký học sinh vào lớp
```bash
curl -X POST http://localhost:5000/api/registrations/CLASS_ID_HERE/register \
  -H "Content-Type: application/json" \
  -d '{
    "student_id": "STUDENT_ID_HERE"
  }'
```

## Tính năng đặc biệt

- **Kiểm tra trùng lịch**: Hệ thống tự động kiểm tra xung đột lịch khi đăng ký lớp
- **Validation**: Kiểm tra dữ liệu đầu vào và quan hệ giữa các bảng
- **Error Handling**: Xử lý lỗi chi tiết với HTTP status codes phù hợp
- **Responsive UI**: Giao diện tương thích với nhiều thiết bị

## Troubleshooting

### Lỗi kết nối MongoDB
```bash
# Kiểm tra container MongoDB
docker ps | grep mongodb

# Xem logs MongoDB
docker logs school_mongodb

# Restart MongoDB
docker restart school_mongodb
```

### Lỗi Backend
```bash
# Xem logs backend
docker logs school_backend

# Restart backend
docker restart school_backend
```

### Lỗi Frontend
```bash
# Xem logs frontend
docker logs school_frontend

# Restart frontend
docker restart school_frontend
```

## Đóng góp

1. Fork project
2. Tạo feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Tạo Pull Request

## License

ISC License

## Liên hệ

- Email: thaitruong.teenup@gmail.com
- Email: lapnguyen.teenup@gmail.com  
- Email: linhoang.teenup@gmail.com 