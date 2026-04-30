# Domain Entities - Unit 4 (u4-history)

## 1. Mức thiết kế (Design Level)

Unit 4 không định nghĩa thực thể mới. Toàn bộ dữ liệu đều được truy xuất từ các thực thể đã được định nghĩa bởi Unit 3 (`AttendanceSession` và `AttendanceRecord`). Unit 4 chỉ cung cấp giao diện đọc (read-only).

## 2. Thực thể Tái sử dụng (Reused Entities from U3)

### 2.1 AttendanceSession (Đọc lại từ U3)

Phiên làm việc trong ngày. U4 truy vấn theo `userId` và `date`.

**Các trường quan tâm trong U4:**

- `id` (UUID): ID phiên
- `userId` (UUID): Chủ sở hữu phiên (dùng để lọc theo người dùng đăng nhập)
- `date` (DateTime): Ngày làm việc (dùng để lọc theo khoảng ngày)
- `status` (Enum: `OPEN` | `COMPLETED`): Trạng thái phiên
- `checkInRecord` (relation): Bản ghi Check-in liên kết
- `checkOutRecord` (relation, nullable): Bản ghi Check-out liên kết (null nếu chưa checkout)

### 2.2 AttendanceRecord (Đọc lại từ U3)

Sự kiện chấm công đơn lẻ (Check-in hoặc Check-out).

**Các trường quan tâm trong U4:**

- `id` (UUID): ID bản ghi
- `type` (Enum: `CHECK_IN` | `CHECK_OUT`): Loại thao tác
- `timestamp` (DateTime): Thời điểm thực hiện
- `latitude` (Float): Vĩ độ GPS
- `longitude` (Float): Kinh độ GPS
- `photoUrl` (String, nullable): URL ảnh bằng chứng (có thể null nếu upload thất bại)

## 3. DTO Đầu ra (Output DTOs)

### 3.1 AttendanceHistoryItemDto (1 dòng trong danh sách)

```
{
  sessionId: string (UUID)
  date: string (YYYY-MM-DD)
  status: 'OPEN' | 'COMPLETED'
  checkIn: {
    timestamp: string (ISO 8601)
    latitude: number
    longitude: number
    photoUrl: string | null
  }
  checkOut: {
    timestamp: string (ISO 8601)
    latitude: number
    longitude: number
    photoUrl: string | null
  } | null
}
```

### 3.2 AttendanceHistoryResponseDto (Response toàn bộ)

```
{
  data: AttendanceHistoryItemDto[]
  total: number
  page: number
  limit: number
  totalPages: number
}
```
