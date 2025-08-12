# Tính Năng Xem Danh Sách Học Sinh Của Lớp

## Tổng Quan

Tính năng này cho phép giáo viên và admin xem danh sách học sinh của từng lớp cụ thể bằng cách click vào lớp trong bảng lịch học.

## Cách Sử Dụng

### 1. **Xem Danh Sách Học Sinh**

#### **Cách 1: Click vào hàng lớp**
- Trong bảng "Weekly Class Schedule", click vào bất kỳ hàng nào của lớp
- Modal sẽ hiện ra hiển thị danh sách học sinh của lớp đó

#### **Cách 2: Sử dụng nút "Xem Học Sinh"**
- Mỗi lớp có nút "👥 Xem Học Sinh" ở cột Action
- Click vào nút này để mở modal danh sách học sinh

### 2. **Thông Tin Hiển Thị**

#### **Thông Tin Lớp**
- Tên lớp
- Môn học
- Thời gian học
- Ngày học trong tuần
- Giáo viên phụ trách
- Sĩ số hiện tại / Tối đa

#### **Danh Sách Học Sinh**
- STT
- Tên học sinh và giới tính
- Lớp hiện tại (Grade)
- Thông tin phụ huynh (tên và email)
- Ngày đăng ký vào lớp
- Trạng thái đăng ký

#### **Thông Tin Sĩ Số**
- Thanh progress bar hiển thị mức độ đầy lớp
- Số chỗ trống còn lại
- Cảnh báo khi lớp đã đầy

## Giao Diện

### **Bảng Lớp Học**
- Hàng có hiệu ứng hover khi di chuột
- Cursor pointer để chỉ ra có thể click
- Nút "Xem Học Sinh" với icon 👥
- Hướng dẫn "Click để xem danh sách học sinh"

### **Modal Danh Sách Học Sinh**
- Kích thước lớn (modal-lg) để hiển thị đầy đủ thông tin
- Header với tên lớp
- Thông tin lớp ở phần đầu
- Bảng danh sách học sinh
- Progress bar sĩ số ở cuối
- Nút đóng modal

## API Endpoints

### **Lấy Danh Sách Học Sinh Của Lớp**
```http
GET /api/classes/{classId}/students
```

#### **Response**
```json
{
  "success": true,
  "class": {
    "id": "class_id",
    "name": "1A",
    "subject": "Văn",
    "day_of_week": "monday",
    "time_slot": "7:00 AM - 10:00 AM",
    "teacher_name": "Giang",
    "max_students": 20,
    "current_students": 15
  },
  "count": 15,
  "data": [
    {
      "registration_id": "reg_id",
      "student": {
        "name": "Trung",
        "current_grade": "Grade 5",
        "gender": "male"
      },
      "parent": {
        "name": "Abc",
        "email": "abc@example.com"
      },
      "registration_date": "2024-01-01T00:00:00.000Z",
      "status": "active"
    }
  ]
}
```

## Cấu Trúc Dữ Liệu

### **ClassRegistration Model**
```javascript
{
  class_id: ObjectId,      // ID của lớp
  student_id: ObjectId,    // ID của học sinh
  parent_id: ObjectId,     // ID của phụ huynh
  status: String,          // Trạng thái đăng ký
  createdAt: Date          // Ngày đăng ký
}
```

### **Student Model**
```javascript
{
  name: String,            // Tên học sinh
  current_grade: String,   // Lớp hiện tại
  gender: String,          // Giới tính
  parent_id: ObjectId      // ID phụ huynh
}
```

### **Parent Model**
```javascript
{
  name: String,            // Tên phụ huynh
  email: String,           // Email
  phone: String            // Số điện thoại
}
```

## Tính Năng Kỹ Thuật

### **Frontend**
- **React Hooks**: useState, useEffect
- **Modal Component**: Tự tạo với CSS
- **Responsive Design**: Tối ưu cho mobile
- **Error Handling**: Xử lý lỗi API

### **Backend**
- **MongoDB Aggregation**: Populate related data
- **Error Handling**: Validation và error messages
- **Performance**: Index cho queries thường xuyên

### **UX/UI**
- **Loading States**: Spinner khi tải dữ liệu
- **Hover Effects**: Hiệu ứng khi di chuột
- **Color Coding**: Màu sắc cho trạng thái
- **Progress Bars**: Hiển thị sĩ số trực quan

## Lưu Ý Quan Trọng

### **Performance**
- API chỉ trả về thông tin cần thiết
- Sử dụng populate để giảm số queries
- Index cho các trường tìm kiếm

### **Security**
- Kiểm tra quyền truy cập (có thể thêm sau)
- Validation dữ liệu đầu vào
- Sanitize output

### **Error Handling**
- Xử lý lỗi network
- Xử lý lỗi server
- Hiển thị thông báo lỗi thân thiện

## Phát Triển Tương Lai

### **Tính Năng Có Thể Thêm**
- **Thêm học sinh vào lớp**: Form đăng ký
- **Xóa học sinh khỏi lớp**: Xác nhận trước khi xóa
- **Chỉnh sửa thông tin**: Cập nhật thông tin học sinh
- **Export danh sách**: PDF, Excel
- **Gửi thông báo**: Email cho phụ huynh

### **Cải Tiến UI/UX**
- **Drag & Drop**: Sắp xếp thứ tự học sinh
- **Search/Filter**: Tìm kiếm học sinh trong lớp
- **Pagination**: Phân trang cho lớp đông học sinh
- **Real-time updates**: WebSocket cho cập nhật real-time

## Troubleshooting

### **Lỗi Thường Gặp**

#### **"Class not found"**
- Kiểm tra ID lớp có đúng không
- Xác nhận lớp tồn tại trong database

#### **"No students found"**
- Lớp có thể chưa có học sinh đăng ký
- Kiểm tra ClassRegistration collection

#### **Modal không hiện**
- Kiểm tra console errors
- Xác nhận component được import đúng
- Kiểm tra state selectedClassId

### **Giải Pháp**
1. Kiểm tra Network tab trong DevTools
2. Xem console logs
3. Verify API endpoint hoạt động
4. Kiểm tra database connections

## Kết Luận

Tính năng xem danh sách học sinh của lớp cung cấp:
- **Giao diện trực quan** để quản lý lớp học
- **Thông tin chi tiết** về học sinh và phụ huynh
- **Theo dõi sĩ số** với progress bar
- **Trải nghiệm người dùng** tốt với modal responsive

Đây là công cụ hữu ích cho giáo viên và admin để quản lý lớp học hiệu quả. 