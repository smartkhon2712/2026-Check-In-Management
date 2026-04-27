# Thành phần Frontend (Frontend Components) - U2 Users

## Cấu trúc Trang (Page Structure)

- `app/admin/users/page.tsx`: Trang quản lý nhân sự dành cho Admin (Dashboard/Danh sách).

## Cấu trúc Thành phần (Component Hierarchy)

```text
AdminUsersPage
├── UsersTable (Hiển thị danh sách nhân viên)
│   ├── UserTableRow
│   └── TablePagination (nếu có)
├── CreateUserModal (Form tạo nhân viên mới)
├── EditUserModal (Form cập nhật thông tin)
├── DeleteConfirmModal (Xác nhận soft delete)
└── ResetPasswordModal (Form Admin đặt lại mật khẩu)
```

## Định nghĩa Component (Component Definitions)

### UsersTable

- **Chức năng**: Hiển thị dạng bảng thông tin các nhân viên.
- **Dữ liệu**: Lấy từ `GET /users`.
- **Cột**: STT, Mã NV (`employee_id`), Họ tên (`full_name`), Username, Số ĐT (`phone`), Vai trò (`role`), Hành động.
- **Hành động**: Nút Edit, Nút Delete, Nút Reset Password.

### CreateUserModal

- **Chức năng**: Form tạo nhân viên.
- **Các trường Input**:
  - Mã NV (text, required)
  - Họ Tên (text, required)
  - Username (text, required)
  - Số điện thoại (text, required)
  - Vai trò (select: Admin/Employee, required)
  - Mật khẩu (password, required, có validate regex)
- **API Call**: `POST /users`

### EditUserModal

- **Chức năng**: Form chỉnh sửa thông tin.
- **Các trường Input**:
  - Họ Tên (text, required)
  - Số điện thoại (text, required)
  - Vai trò (select: Admin/Employee, required)
- **API Call**: `PATCH /users/:id`

### DeleteConfirmModal

- **Chức năng**: Cảnh báo Admin trước khi xóa.
- **API Call**: `DELETE /users/:id`

### ResetPasswordModal

- **Chức năng**: Cho phép Admin nhập mật khẩu mới.
- **Các trường Input**:
  - Mật khẩu mới (password, required, validate regex)
  - Xác nhận mật khẩu mới (password, required)
- **API Call**: `POST /users/:id/reset-password`

## Quản lý Trạng thái & Hook (State Management)

- `useUsers()`: Hook quản lý việc fetch, create, update, delete user. Gọi các API client và lưu cache cục bộ/quản lý loading state.
