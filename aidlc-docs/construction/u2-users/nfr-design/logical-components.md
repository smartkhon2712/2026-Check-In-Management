# Các Thành phần Logic (Logical Components) - U2 Users

## Thành phần Backend (Backend Components)

### 1. Throttler / Rate Limiting Component
- **Package**: `@nestjs/throttler`
- **Chức năng**: Theo dõi và đếm số lượng Request theo một key cụ thể (IP + Admin ID). Từ chối nếu vượt giới hạn.
- **Tích hợp**: Đăng ký `ThrottlerModule` ở mức hệ thống (`AppModule`) hoặc cục bộ (`UsersModule`). Áp dụng `@UseGuards(ThrottlerGuard)` lên các endpoint POST nhạy cảm của Controller.

### 2. Pagination Utility Component
- **Vị trí**: Tạo một thư mục chung ví dụ `src/common/pagination` (hoặc `src/shared/dtos`).
- **Chức năng**: Cung cấp các Class/DTO dùng chung gồm `PageDto`, `PageOptionsDto`, `PageMetaDto`.
- **Tích hợp**: `UsersService.findAll` sẽ nhận vào `PageOptionsDto`, tính toán `skip` và trả về một `PageDto<UserEntity>`.

### 3. Serialization Component
- **Cơ chế**: NestJS `ClassSerializerInterceptor` + `class-transformer`.
- **Chức năng**: Trích lọc dữ liệu trước khi gửi HTTP Response.
- **Tích hợp**: Thêm `@UseInterceptors(ClassSerializerInterceptor)` vào `UsersController`.

## Thành phần Frontend (Frontend Components)

### 1. Generic Table / Pagination State Component
- **Chức năng**: Quản lý State phân trang trên UI (Page hiện tại, Search keyword) và đồng bộ với URL params.
- **Giao diện**: Component `DataTable` có thể nhận vào tham số `data` và `meta` (từ `PageDto`) để tự động vẽ nút "Next/Prev" hoặc danh sách số trang.

### 2. Global API Interceptor (Axios / Fetch)
- **Chức năng**: Theo dõi các lỗi HTTP trả về từ Backend.
- **Tích hợp**: Cấu hình tự động bắt mã lỗi `429 Too Many Requests` (Rate Limit bị kích hoạt) để hiển thị thông báo Toast cảnh báo Admin (ví dụ: "Bạn thao tác quá nhanh, vui lòng thử lại sau 1 phút") thay vì thông báo lỗi hệ thống chung chung.
