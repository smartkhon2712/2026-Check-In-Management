# Mẫu Thiết kế NFR (NFR Design Patterns) - U2 Users

## 1. Mẫu Phân trang Chung (Generic Pagination Pattern)
- **Mục đích**: Chuẩn hóa cách trả về dữ liệu danh sách cho toàn bộ hệ thống (dùng chung cho U2, U4, U5).
- **Thiết kế**:
  - Tạo `PageOptionsDto`: Nhận vào `page` (trang hiện tại), `take` (số lượng mỗi trang), `search` (từ khóa).
  - Tạo `PageMetaDto`: Chứa metadata như `page`, `take`, `itemCount` (tổng số record), `pageCount` (tổng số trang), `hasPreviousPage`, `hasNextPage`.
  - Tạo `PageDto<T>`: DTO Generic chứa danh sách dữ liệu thực tế (`data: T[]`) và metadata (`meta: PageMetaDto`).
- **Lợi ích**: Frontend dễ dàng viết chung một Hook và Component xử lý phân trang cho mọi loại bảng dữ liệu.

## 2. Mẫu Bảo vệ Dữ liệu (Data Protection Pattern)
- **Mục đích**: Đảm bảo an toàn, ẩn các trường nhạy cảm như `passwordHash` một cách triệt để và tự động khi trả dữ liệu về Frontend.
- **Thiết kế**:
  - Áp dụng `ClassSerializerInterceptor` của NestJS tại Controller (hoặc Global).
  - Định nghĩa class `UserResponseDto` (hoặc `UserEntity`) và sử dụng decorator `@Exclude()` của `class-transformer` trên trường `passwordHash`.
  - Các hàm trong `UsersController` luôn trả về một thể hiện (instance) của class này, qua đó Interceptor sẽ tự động loại bỏ các trường bị `@Exclude()`.

## 3. Mẫu Giới hạn Tần suất (Rate Limiting Pattern)
- **Mục đích**: Chống Brute Force, chống Spam API Đặt lại mật khẩu và API Tạo tài khoản.
- **Thiết kế**:
  - Tích hợp package `@nestjs/throttler`.
  - Xây dựng một Custom Throttler Guard (nếu cần) để tính giới hạn dựa trên khóa (Key) kết hợp giữa: **Địa chỉ IP của Request** và **ID của Admin** (`req.user.id`).
  - Nếu số lần gọi vượt ngưỡng (ví dụ: 10 lần / phút), trả về lỗi HTTP `429 Too Many Requests`.
