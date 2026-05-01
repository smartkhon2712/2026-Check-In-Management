# Kế hoạch NFR Requirements - Unit 5 (u5-admin-attendance)

## Danh sách Kiểm tra (Checklist)

- [x] Đọc và phân tích Functional Design artifacts
- [x] Đánh giá các yêu cầu phi chức năng
- [x] Xác nhận tech stack (tái sử dụng từ U1-U4)
- [x] Tạo nfr-requirements.md
- [x] Tạo tech-stack-decisions.md

## Quyết định NFR

- **Scalability**: Cùng quy mô < 100 nhân viên — không cần cache hay horizontal scaling.
- **Performance**: `GET /admin/attendance` phản hồi < 500ms (phân trang, không quá 100 bản ghi/trang).
- **Security**: AdminGuard bắt buộc. Role-based access kiểm tra ở Guard layer trước khi vào service.
- **Tech Stack**: NestJS + Prisma + Next.js — **giống hệt U1-U4, không thay đổi**.
