# Tech Stack Decisions - Unit 4 (u4-history)

## 1. Backend

- **Framework:** NestJS (tái sử dụng, không có thay đổi)
- **ORM:** Prisma Client — truy vấn `attendanceSession.findMany()` với `include`, `where`, `orderBy`, `skip`, `take`.
- **Validation:** `class-validator` + `class-transformer` qua NestJS `ValidationPipe` để validate tham số query (`page`, `limit`, `startDate`, `endDate`).
- **DTO Query Params:** `GetHistoryQueryDto` với decorators `@IsOptional()`, `@IsDateString()`, `@IsInt()`, `@Min()`, `@Max()`.
- **Không cần công nghệ mới:** Không có upload, không có storage call, không có external service.

## 2. Frontend

- **Framework:** Next.js (App Router) — tái sử dụng
- **HTTP Client:** `axios` (qua `api.ts` đã có sẵn)
- **State management:** React `useState` + `useEffect` (đơn giản, không cần Zustand cho tính năng này)
- **UI Components:** shadcn/ui (Card, Badge, Button, Input — đã cài sẵn từ U1/U2)
- **Date picker:** HTML5 native `<input type="date">` (không cần thêm thư viện như react-datepicker để đơn giản hóa)
- **Không cần thư viện mới:** Toàn bộ stack đã được cài từ các unit trước.

## 3. Kiến trúc Triển khai

- Không thay đổi so với U1, U2, U3 (EC2 + RDS PostgreSQL + S3).
- Không yêu cầu thêm tài nguyên hạ tầng mới.
