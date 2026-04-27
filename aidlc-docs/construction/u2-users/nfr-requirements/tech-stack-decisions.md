# Lựa chọn Công nghệ (Tech Stack Decisions) - U2 Users

## Ngăn xếp Công nghệ Hiện tại (Existing Stack)
- **Backend**: NestJS, Prisma ORM, PostgreSQL (nhất quán với Unit 1).
- **Frontend**: Next.js (App Router), React, Tailwind CSS (nếu có), React Hook Form.

## Quyết định Công nghệ Bổ sung cho U2

### 1. Backend: Phân trang & Tìm kiếm
- **Tech Stack**: Prisma Client (sử dụng `take`, `skip` kết hợp với `where` cho tính năng phân trang và tìm kiếm).
- **Rationale**: Prisma hỗ trợ sẵn các toán tử truy vấn (ví dụ `contains`, `mode: 'insensitive'`) rất tiện lợi cho tìm kiếm văn bản đơn giản, và offset/cursor pagination.

### 2. Backend: Rate Limiting
- **Tech Stack**: `@nestjs/throttler`
- **Rationale**: Đây là package chuẩn và tối ưu nhất được NestJS cung cấp để quản lý giới hạn tần suất yêu cầu (Rate Limiting). Dễ dàng tích hợp dưới dạng Guard vào các endpoint nhạy cảm (như tạo tài khoản hoặc đổi mật khẩu).

### 3. Frontend: Phân trang (Pagination)
- **Tech Stack**: Cơ chế Server Actions (nếu dùng Next.js RSC) hoặc React Query/SWR kết hợp Query Parameters (`?page=1&search=...`).
- **Rationale**: Hỗ trợ đồng bộ trạng thái tìm kiếm/phân trang trên URL, giúp người dùng có thể chia sẻ link hoặc làm mới trang mà không mất trạng thái.

### 4. Database Schema
- **Tech Stack**: Thêm cột `full_name`, `employee_id`, `deletedAt` vào mô hình `User` hiện có bằng Prisma Schema.
- **Rationale**: Mở rộng trực tiếp model có sẵn giúp tận dụng được Guard và Logic xác thực đã xây dựng từ Unit 1.
