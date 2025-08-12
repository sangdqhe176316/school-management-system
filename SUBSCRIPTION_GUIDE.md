# Hướng Dẫn Sử Dụng Hệ Thống Quản Lý Gói Học (Subscription Management)

## Tổng Quan

Hệ thống quản lý gói học cho phép:
- **Khởi tạo gói học** cho học sinh với các thông tin chi tiết
- **Theo dõi buổi đã dùng/còn lại** một cách trực quan
- **Quản lý trạng thái gói học** (đang hoạt động, hết hạn, hoàn thành, đã hủy)
- **Báo cáo và thống kê** tổng quan về gói học

## Các Tính Năng Chính

### 1. Quản Lý Gói Học (SubscriptionManagement.js)

#### Tạo Gói Học Mới
- **Chọn học sinh**: Từ danh sách học sinh có sẵn
- **Tên gói**: Đặt tên cho gói học (VD: Gói Cơ Bản, Gói Premium)
- **Loại gói**: 
  - `basic`: Cơ Bản
  - `premium`: Premium  
  - `vip`: VIP
  - `custom`: Tùy Chỉnh
- **Mô tả**: Thông tin chi tiết về gói học
- **Thời hạn**: Ngày bắt đầu và kết thúc
- **Số buổi**: Tổng số buổi học trong gói
- **Giá**: Chi phí gói học (VND)
- **Ghi chú**: Thông tin bổ sung

#### Bộ Lọc và Tìm Kiếm
- **Trạng thái**: Lọc theo trạng thái gói học
- **Loại gói**: Lọc theo loại gói
- **Trạng thái thanh toán**: Lọc theo tình trạng thanh toán
- **Tên học sinh**: Tìm kiếm theo tên học sinh

#### Danh Sách Gói Học
- Hiển thị thông tin chi tiết mỗi gói
- Thanh tiến độ sử dụng buổi học
- Trạng thái gói học với màu sắc trực quan
- Thao tác: Đánh dấu đã học, hủy gói

### 2. Theo Dõi Sử Dụng Buổi Học (SessionUsageTracker.js)

#### Mục Đích
- Theo dõi việc sử dụng buổi học của học sinh
- Đánh dấu buổi học đã được sử dụng
- Quản lý tiến độ sử dụng gói học

#### Tính Năng
- **Bộ lọc**: Theo trạng thái và tên học sinh
- **Tiến độ sử dụng**: Thanh progress bar với màu sắc
- **Thao tác**: Nút đánh dấu đã học cho gói đang hoạt động
- **Tóm tắt**: Thống kê nhanh về tình trạng sử dụng

### 3. Xem Thông Tin Gói Học (StudentSubscriptionView.js)

#### Mục Đích
- Hiển thị thông tin gói học của một học sinh cụ thể
- Giao diện thân thiện với người dùng

#### Tính Năng
- **Card view**: Hiển thị gói học dạng card đẹp mắt
- **Thông tin chi tiết**: Tất cả thông tin về gói học
- **Tiến độ sử dụng**: Progress bar trực quan
- **Trạng thái**: Badge màu sắc cho trạng thái

## API Endpoints

### Tạo Gói Học
```http
POST /api/subscriptions
Content-Type: application/json

{
  "student_id": "student_id_here",
  "package_name": "Gói Cơ Bản",
  "package_type": "basic",
  "description": "Gói học cơ bản cho người mới bắt đầu",
  "start_date": "2024-01-01",
  "end_date": "2024-12-31",
  "total_sessions": 20,
  "price": 2000000,
  "notes": "Ghi chú bổ sung"
}
```

### Đánh Dấu Đã Học
```http
PATCH /api/subscriptions/{id}/use
```

### Lấy Danh Sách Gói Học
```http
GET /api/subscriptions?status=active&package_type=basic&page=1&limit=10
```

### Lấy Thống Kê
```http
GET /api/subscriptions/stats
```

### Lấy Gói Học Của Học Sinh
```http
GET /api/students/{student_id}/subscriptions
```

## Cấu Trúc Dữ Liệu

### Subscription Model
```javascript
{
  student_id: ObjectId,        // ID học sinh
  package_name: String,        // Tên gói học
  package_type: String,        // Loại gói (basic/premium/vip/custom)
  description: String,         // Mô tả gói học
  start_date: Date,           // Ngày bắt đầu
  end_date: Date,             // Ngày kết thúc
  total_sessions: Number,     // Tổng số buổi
  used_sessions: Number,      // Số buổi đã dùng
  price: Number,              // Giá gói học
  status: String,             // Trạng thái (active/expired/completed/cancelled)
  payment_status: String,     // Trạng thái thanh toán (pending/paid/overdue)
  notes: String,              // Ghi chú
  timestamps: true            // Ngày tạo/cập nhật
}
```

### Virtual Fields (Tự động tính toán)
- `remaining_sessions`: Số buổi còn lại
- `usage_percentage`: Phần trăm đã sử dụng
- `days_remaining`: Số ngày còn lại
- `is_active`: Gói có đang hoạt động không

## Quy Trình Sử Dụng

### 1. Tạo Gói Học
1. Vào trang "Quản lý Gói Học"
2. Điền thông tin gói học trong form
3. Chọn học sinh từ danh sách
4. Nhấn "Tạo Gói Học"

### 2. Theo Dõi Sử Dụng
1. Vào trang "Theo Dõi Sử Dụng Buổi Học"
2. Lọc theo trạng thái và tên học sinh
3. Xem tiến độ sử dụng của từng gói
4. Nhấn "Đánh Dấu Đã Học" khi học sinh tham gia buổi học

### 3. Xem Thông Tin
1. Vào trang "Thông Tin Gói Học Của Học Sinh"
2. Chọn học sinh để xem gói học
3. Xem chi tiết từng gói với giao diện card

## Trạng Thái Gói Học

### Active (Đang hoạt động)
- Gói học đang trong thời hạn
- Còn buổi học chưa sử dụng
- Có thể đánh dấu đã học

### Expired (Hết hạn)
- Đã quá ngày kết thúc
- Không thể sử dụng thêm
- Cần gia hạn hoặc tạo gói mới

### Completed (Hoàn thành)
- Đã sử dụng hết số buổi học
- Gói học hoàn thành
- Có thể tạo gói mới

### Cancelled (Đã hủy)
- Gói học bị hủy bỏ
- Có ghi chú lý do hủy
- Không thể sử dụng

## Trạng Thái Thanh Toán

### Pending (Chờ thanh toán)
- Gói học chưa thanh toán
- Cần theo dõi và nhắc nhở

### Paid (Đã thanh toán)
- Gói học đã thanh toán đầy đủ
- Có thể sử dụng bình thường

### Overdue (Quá hạn)
- Quá hạn thanh toán
- Cần xử lý gấp

## Báo Cáo và Thống Kê

### Dashboard
- **Tổng gói**: Số lượng gói học tổng cộng
- **Đang hoạt động**: Số gói đang sử dụng
- **Tổng buổi học**: Tổng số buổi học trong tất cả gói
- **Tổng doanh thu**: Tổng thu nhập từ gói học

### Thống Kê Chi Tiết
- Phân bố theo loại gói
- Phân bố theo trạng thái
- Phân bố theo trạng thái thanh toán

## Lưu Ý Quan Trọng

### Validation
- Ngày kết thúc phải sau ngày bắt đầu
- Số buổi đã dùng không được vượt quá tổng số buổi
- Tự động cập nhật trạng thái dựa trên ngày và số buổi

### Bảo Mật
- Chỉ admin/giáo viên mới có thể tạo và quản lý gói học
- Học sinh chỉ có thể xem thông tin gói của mình
- Log đầy đủ các thao tác quan trọng

### Performance
- Index database cho các trường tìm kiếm thường xuyên
- Pagination cho danh sách dài
- Caching cho thống kê không thay đổi thường xuyên

## Troubleshooting

### Lỗi Thường Gặp
1. **"Student not found"**: Kiểm tra ID học sinh có tồn tại không
2. **"No remaining sessions"**: Gói học đã hết buổi
3. **"Subscription has expired"**: Gói học đã quá hạn
4. **"Used sessions cannot exceed total sessions"**: Dữ liệu không hợp lệ

### Giải Pháp
1. Kiểm tra dữ liệu đầu vào
2. Xác nhận trạng thái gói học
3. Kiểm tra ngày tháng
4. Xem log lỗi chi tiết

## Phát Triển Tương Lai

### Tính Năng Có Thể Thêm
- **Gia hạn gói học**: Tự động hoặc thủ công
- **Chuyển gói**: Chuyển từ gói này sang gói khác
- **Hoàn tiền**: Xử lý hoàn tiền khi hủy gói
- **Báo cáo chi tiết**: Export Excel, PDF
- **Thông báo**: Email/SMS nhắc nhở
- **Tích hợp thanh toán**: PayPal, VNPay, etc.

### Cải Tiến UI/UX
- **Dark mode**: Giao diện tối
- **Responsive**: Tối ưu cho mobile
- **Drag & Drop**: Sắp xếp gói học
- **Calendar view**: Xem lịch sử dụng
- **Charts**: Biểu đồ thống kê

## Kết Luận

Hệ thống quản lý gói học cung cấp giải pháp toàn diện cho việc:
- Quản lý gói học của học sinh
- Theo dõi tiến độ sử dụng
- Báo cáo và thống kê
- Tự động hóa quy trình

Với giao diện thân thiện và tính năng đầy đủ, hệ thống giúp giáo viên và admin quản lý hiệu quả các gói học, đồng thời cung cấp thông tin rõ ràng cho học sinh và phụ huynh. 