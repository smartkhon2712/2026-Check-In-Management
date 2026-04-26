# Phụ thuộc giữa các Component (Component Dependency)

## Ma trận Phụ thuộc (Dependency Matrix)

Chú giải:
- D = Phụ thuộc trực tiếp (Direct dependency)
- O = Phụ thuộc tùy chọn (Optional dependency)
- - = Không có phụ thuộc

| Từ \ Đến        | Auth | Users | Attendance | AdminAttendance | Storage | Persistence | AuditPort | Frontend |
| --------------- | ---- | ----- | ---------- | --------------- | ------- | ----------- | --------- | -------- |
| Auth            | -    | D     | -          | -               | -       | D           | -         | -        |
| Users           | -    | -     | -          | -               | -       | D           | -         | -        |
| Attendance      | -    | D     | -          | -               | D       | D           | -         | -        |
| AdminAttendance | -    | D     | D          | -               | -       | D           | O         | -        |
| Frontend        | D    | D     | D          | D               | -       | -           | -         | -        |

## Mẫu Giao tiếp (Communication Patterns)

- Frontend -> Backend: Gọi qua REST/JSON trên nền HTTPS.
- Controller -> Service -> Repository/Storage: Gọi đồng bộ nội bộ trong cùng process.
- Thao tác tệp (Storage access): Thông qua lớp trừu tượng `StorageService`.
- Tích hợp Audit: Cổng tùy chọn (optional port) được gọi từ `AdminAttendanceService`.

## Luồng Dữ liệu Tổng quan (High-level Data Flow)

1. **Nhân viên đăng nhập**:
   - Frontend -> Endpoint Auth -> AuthService -> Tra cứu Users -> Phát hành token.
2. **Check in / Check out**:
   - Frontend upload ảnh + GPS -> Attendance service -> StorageService lưu ảnh -> Persistence ghi dữ liệu.
3. **Lịch sử cá nhân**:
   - Frontend gửi bộ lọc -> AttendanceHistoryService -> Persistence truy vấn -> Trả về danh sách.
4. **Quản lý của Admin**:
   - Frontend Admin -> Users/AdminAttendance services -> Persistence cập nhật dữ liệu.

## Chiến lược Khớp nối (Coupling Strategy)

- Các module nghiệp vụ (Domain modules) có tính liên kết cao theo từng tính năng kinh doanh (business capability).
- Các thành phần kỹ thuật chung (storage, persistence, audit port) được trừu tượng hóa qua các Interface.
- Hạn chế tối đa logic tại controller, giữ việc điều phối toàn bộ ở tầng service.
