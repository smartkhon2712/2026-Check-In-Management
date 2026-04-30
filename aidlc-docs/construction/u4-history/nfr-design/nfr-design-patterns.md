# NFR Design Patterns - Unit 4 (u4-history)

## 1. Mẫu Phân quyền Dữ liệu (Data Scoping Pattern)

- **Mục tiêu**: Đảm bảo nhân viên chỉ đọc được dữ liệu của chính mình.
- **Thiết kế**:
  - Controller trích xuất `userId` từ `req.authUser.userId` (JWT payload đã được xác thực bởi `AccessTokenGuard`).
  - `userId` được truyền trực tiếp vào `service.getHistory(userId, ...)` như một tham số bắt buộc — không nhận từ query string của client.
  - Prisma query luôn bao gồm `where: { userId }` → đảm bảo phân quyền ở tầng DB.

## 2. Mẫu Validation Pipeline (Input Validation)

- **Mục tiêu**: Ngăn chặn truy vấn không hợp lệ (tham số sai kiểu, khoảng ngày ngược).
- **Thiết kế**:
  - Sử dụng NestJS `ValidationPipe` với `transform: true` để tự động parse kiểu.
  - `GetHistoryQueryDto` sử dụng:
    - `@IsOptional() @IsDateString()` cho `startDate` và `endDate`.
    - `@IsOptional() @Type(() => Number) @IsInt() @Min(1)` cho `page`.
    - `@IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(100)` cho `limit`.
  - Kiểm tra logic `startDate > endDate` ở tầng Service, ném `BadRequestException`.

## 3. Mẫu Phân trang Offset (Offset Pagination Pattern)

- **Mục tiêu**: Trả về kết quả từng trang nhỏ, kèm metadata.
- **Thiết kế**:
  - Service thực hiện 2 truy vấn Prisma song song (`Promise.all`):
    1. `findMany` với `skip`, `take`, `orderBy`, `where`, `include` để lấy dữ liệu trang.
    2. `count` với `where` để lấy tổng số bản ghi.
  - Tính `totalPages = Math.ceil(total / limit)`.
  - Response wrapper: `{ data, total, page, limit, totalPages }`.

## 4. Mẫu Đồng bộ (Synchronous Read Pattern)

- **Mục tiêu**: Đơn giản, dễ debug.
- **Thiết kế**: Endpoint là read-only, không cần async job, message queue, hay caching. Prisma query trực tiếp là đủ với quy mô < 100 users.
