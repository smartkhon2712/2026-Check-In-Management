# Domain Entities - Unit 5 (u5-admin-attendance)

## 1. Mức thiết kế (Design Level)

Unit 5 **không định nghĩa thực thể mới trong DB**. Toàn bộ dữ liệu đọc từ `AttendanceSession` và `AttendanceRecord` (định nghĩa ở U3). Unit 5 **mở rộng quyền ghi** cho Admin: cho phép cập nhật `timestamp` của `AttendanceRecord`.

## 2. Thực thể Tái sử dụng (Reused Entities from U3)

### 2.1 AttendanceSession

Phiên làm việc trong ngày. U5 truy vấn không có giới hạn `userId` (Admin xem tất cả).

**Các trường quan tâm trong U5:**

| Trường             | Kiểu                  | Mô tả                                           |
| ------------------ | --------------------- | ----------------------------------------------- |
| `id`               | UUID                  | ID phiên                                        |
| `userId`           | UUID                  | Nhân viên sở hữu phiên                          |
| `date`             | DateTime              | Ngày làm việc                                   |
| `status`           | `OPEN` \| `COMPLETED` | Trạng thái phiên                                |
| `checkInRecordId`  | UUID                  | FK → AttendanceRecord                           |
| `checkOutRecordId` | UUID \| null          | FK → AttendanceRecord (null nếu OPEN)           |
| `user`             | relation              | Thông tin nhân viên (join để lấy tên, username) |
| `checkInRecord`    | relation              | Bản ghi Check-in                                |
| `checkOutRecord`   | relation \| null      | Bản ghi Check-out                               |

### 2.2 AttendanceRecord (Đọc + Ghi trong U5)

**Các trường quan tâm trong U5:**

| Trường      | Kiểu                      | Mô tả                                                |
| ----------- | ------------------------- | ---------------------------------------------------- |
| `id`        | UUID                      | ID bản ghi                                           |
| `type`      | `CHECK_IN` \| `CHECK_OUT` | Loại thao tác                                        |
| `timestamp` | DateTime                  | Thời điểm thực hiện — **có thể được Admin cập nhật** |
| `latitude`  | Float                     | Vĩ độ GPS                                            |
| `longitude` | Float                     | Kinh độ GPS                                          |
| `photoUrl`  | String \| null            | URL ảnh bằng chứng                                   |

### 2.3 User (Join từ U1/U2)

**Các trường quan tâm trong U5 (chỉ đọc):**

| Trường        | Kiểu           | Mô tả         |
| ------------- | -------------- | ------------- |
| `id`          | UUID           | ID nhân viên  |
| `username`    | String         | Tên đăng nhập |
| `full_name`   | String \| null | Tên đầy đủ    |
| `employee_id` | String \| null | Mã nhân viên  |

## 3. DTO Đầu vào (Input DTOs)

### 3.1 AdminGetAttendanceQueryDto (Query params cho danh sách)

```
{
  employeeId?: string (UUID — lọc theo nhân viên cụ thể)
  startDate?: string (YYYY-MM-DD)
  endDate?: string (YYYY-MM-DD)
  page?: number (mặc định 1)
  limit?: number (mặc định 20, tối đa 100)
}
```

### 3.2 AdminUpdateAttendanceDto (Body cho PATCH)

```
{
  checkinTime?: string (ISO 8601 DateTime)
  checkoutTime?: string (ISO 8601 DateTime)
}
```

## 4. DTO Đầu ra (Output DTOs)

### 4.1 AdminAttendanceItemDto (1 dòng trong danh sách)

```
{
  sessionId: string (UUID)
  date: string (YYYY-MM-DD)
  status: 'OPEN' | 'COMPLETED'
  employee: {
    id: string
    username: string
    fullName: string | null
    employeeId: string | null
  }
  checkIn: {
    recordId: string
    timestamp: string (ISO 8601)
    latitude: number
    longitude: number
    photoUrl: string | null
  }
  checkOut: {
    recordId: string
    timestamp: string (ISO 8601)
    latitude: number
    longitude: number
    photoUrl: string | null
  } | null
}
```

### 4.2 AdminAttendanceListResponseDto (Response danh sách)

```
{
  data: AdminAttendanceItemDto[]
  total: number
  page: number
  limit: number
  totalPages: number
}
```

### 4.3 AdminAttendanceUpdateResponseDto (Response sau khi cập nhật)

```
{
  sessionId: string
  message: string
  updatedAt: string (ISO 8601)
}
```
