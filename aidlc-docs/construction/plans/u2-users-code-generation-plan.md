# Kế hoạch Sinh Mã (Code Generation Plan) - U2 Users

## Context
- **Unit**: U2 (Quản lý Người dùng)
- **Dependencies**: Cần Unit 1 đã hoàn tất (Cơ chế JWT, Role Guard, Entity User cơ bản).
- **Stories**:
  - `A1-S1` Tạo tài khoản nhân viên
  - `A1-S2` Cập nhật thông tin tài khoản
  - `A1-S3` Xóa tài khoản nhân viên
  - `A1-S4` Đặt lại (Reset) mật khẩu nhân viên
  - `A1-E1` Xử lý lỗi trùng username khi tạo mới

## Execution Steps

### 1. Database & Prisma Update
- [x] **Step 1**: Cập nhật `backend/prisma/schema.prisma` thêm các trường `full_name`, `employee_id`, `deletedAt` cho model `User`. Chạy script sinh Prisma Client.

### 2. Common Utilities & Pagination
- [x] **Step 2**: Tạo thư mục và file cấu trúc phân trang dùng chung `backend/src/common/pagination/` (gồm PageOptionsDto, PageMetaDto, PageDto).

### 3. Backend DTOs & Entities
- [x] **Step 3**: Xây dựng các DTOs cho thao tác User (CreateUserDto, UpdateUserDto, ResetPasswordDto, UserFilterDto) trong `backend/src/users/dto/`.
- [x] **Step 4**: Định nghĩa `UserEntity` trong `backend/src/users/entities/user.entity.ts` có sử dụng `@Exclude()` để bảo mật trường `passwordHash`.

### 4. Backend Logic & Services
- [x] **Step 5**: Tích hợp Redis và `@nestjs/throttler` vào file `backend/src/app.module.ts` (hoặc cấu hình module riêng) để đáp ứng giới hạn Rate Limit.
- [x] **Step 6**: Viết toàn bộ nghiệp vụ trong `backend/src/users/users.service.ts`: hỗ trợ Hash password, check Unique, Soft Delete, và Pagination/Search.
- [x] **Step 7**: Hoàn thiện endpoint API trong `backend/src/users/users.controller.ts`, tích hợp RoleGuard (ADMIN), ThrottlerGuard, và ClassSerializerInterceptor.
- [x] **Step 8**: Viết Unit Tests cho `UsersService` và `UsersController` đảm bảo độ bao phủ các luồng.

### 5. Frontend Services & Utilities
- [x] **Step 9**: Bổ sung interface Frontend `frontend/src/types/user.ts` phản ánh kiểu dữ liệu trả về (gồm generic Page type).
- [x] **Step 10**: Thiết lập service gọi API `frontend/src/services/users.service.ts` để thao tác quản lý nhân viên (truyền JWT Header, bắt lỗi HTTP 429).

### 6. Frontend UI Components
- [x] **Step 11**: Xây dựng Hook `frontend/src/hooks/useUsers.ts` quản lý state table, fetching và error handling.
- [x] **Step 12**: Tạo các UI Components trong `frontend/src/app/admin/users/components/`: UsersTable, CreateUserModal, EditUserModal, DeleteConfirmModal, ResetPasswordModal. *Chú ý: gắn `data-testid` tự động hóa.*
- [x] **Step 13**: Cập nhật trang giao diện chính `frontend/src/app/admin/users/page.tsx` nối kết table và các modal.
- [x] **Step 14**: Viết Unit Test cơ bản cho các frontend component (UsersTable, UseUsers hook).

### 7. Documentation & Summary
- [x] **Step 15**: Tạo file tài liệu `aidlc-docs/construction/u2-users/code/summary.md` chứa danh sách tổng kết thay đổi.
