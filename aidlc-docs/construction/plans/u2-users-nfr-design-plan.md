# NFR Design Plan - Unit 2 (Quản lý Người dùng)

## NFR Design Goals

- [ ] Thiết kế mẫu phân trang (Pagination Pattern) tái sử dụng cho Backend và Frontend.
- [ ] Thiết kế kiến trúc Rate Limiting cho API nhạy cảm.
- [ ] Xây dựng mô hình bảo vệ dữ liệu (Data Privacy Pattern) để ẩn `passwordHash`.
- [ ] Xác định các thành phần logic (Logical Components) cần thiết để hỗ trợ NFR.

## Clarification Questions

**Câu hỏi 1: Mẫu Phân trang (Pagination Pattern)**
Dự án có cần tạo một DTO/Interface chuẩn (Generic Pagination) dùng chung cho tất cả các Unit (ví dụ U2, U4, U5 đều cần phân trang) không, hay cứ xử lý riêng biệt trong module Users trước rồi sau này tính tiếp?
[Answer]: Có

**Câu hỏi 2: Bảo vệ Dữ liệu (Data Protection Pattern)**
Để đảm bảo `passwordHash` không bao giờ bị lộ qua API, bạn muốn áp dụng phương pháp nào: (A) Bỏ thủ công trong mọi câu lệnh `Prisma.select`, hay (B) Dùng `ClassSerializerInterceptor` của NestJS để tự động ẩn các thuộc tính có decorator `@Exclude()` ở tầng Controller?
[Answer]:B

**Câu hỏi 3: Rate Limiting Strategy (Security)**
Đối với API nhạy cảm như Đặt lại mật khẩu (`POST /users/:id/reset-password`), Rate Limiting nên tính giới hạn dựa trên địa chỉ IP của Admin, dựa trên `userId` của Admin đang đăng nhập, hay dựa trên `userId` của người bị đổi mật khẩu? (Nên kết hợp IP hoặc ID của Admin).
[Answer]:Kết hợp IP và ID của Admin đang đăng nhập
