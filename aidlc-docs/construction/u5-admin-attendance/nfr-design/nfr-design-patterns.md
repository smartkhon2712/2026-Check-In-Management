# NFR Design Patterns - Unit 5 (u5-admin-attendance)

## 1. Mẫu Phân quyền Role-Based (Admin Role Guard Pattern)

- **Mục tiêu**: Chỉ Admin được phép truy cập toàn bộ endpoint của module.
- **Thiết kế**:
  - `AdminGuard` (đã có từ U1) kiểm tra JWT payload có `role === 'ADMIN'`.
  - Áp dụng ở Controller level với `@UseGuards(AccessTokenGuard, AdminGuard)`.
  - Không có data scoping theo `userId` — đây là điểm khác biệt so với U4 (Employee only sees own data).
  - Trả về 403 Forbidden nếu role không phải ADMIN.

## 2. Mẫu Validation Pipeline cho Admin (Admin Input Validation Pattern)

- **Mục tiêu**: Ngăn chặn query không hợp lệ và cập nhật vi phạm constraint.
- **Thiết kế đọc** (`GET /admin/attendance`):
  - `AdminGetAttendanceQueryDto` với `@IsOptional() @IsUUID()` cho `employeeId`.
  - `@IsOptional() @IsDateString()` cho `startDate`, `endDate`.
  - `@IsOptional() @Type(() => Number) @IsInt() @Min(1)` cho `page`.
  - `@IsOptional() @Type(() => Number) @IsInt() @Min(1) @Max(100)` cho `limit`.
  - Kiểm tra `startDate > endDate` ở tầng Service → `BadRequestException`.
- **Thiết kế ghi** (`PATCH /admin/attendance/:sessionId`):
  - `AdminUpdateAttendanceDto` với `@IsOptional() @IsISO8601()` cho `checkinTime`, `checkoutTime`.
  - `@IsNotEmpty()` validator đảm bảo ít nhất 1 trường được cung cấp (custom validator hoặc Service-level check).
  - Constraint `checkinTime < checkoutTime` kiểm tra ở Service layer với error code `INVALID_RANGE`.

## 3. Mẫu Phân trang Offset (Offset Pagination Pattern)

- **Mục tiêu**: Tương tự U4 nhưng áp dụng cho Admin (xem tất cả nhân viên, limit mặc định 20).
- **Thiết kế**:
  - Service thực hiện `Promise.all([findMany(...), count(...)])`.
  - `findMany` include `user` (id, username, full_name, employee_id), `checkInRecord`, `checkOutRecord`.
  - `orderBy: { date: 'desc' }`.
  - Response: `{ data: AdminAttendanceItemDto[], total, page, limit, totalPages }`.

## 4. Mẫu Transaction Ghi (Atomic Write Transaction Pattern)

- **Mục tiêu**: Đảm bảo tính toàn vẹn khi cập nhật timestamp.
- **Thiết kế**:
  - Service sử dụng `prisma.$transaction([...])` để bao bọc tất cả các `update` trong một transaction.
  - Nếu cập nhật `checkInRecord.timestamp` thành công nhưng `checkOutRecord.timestamp` thất bại → rollback.
  - Trả về thông tin session đã cập nhật.

## 5. Mẫu Port/Adapter cho Audit (Audit Port/Adapter Pattern)

- **Mục tiêu**: Future-ready cho A3-S1 (Audit trail) mà không làm phức tạp code hiện tại.
- **Thiết kế**:

  ```
  interface AuditPort {
    log(event: AuditEvent): Promise<void>;
  }

  class NullAuditAdapter implements AuditPort {
    async log(event: AuditEvent): Promise<void> {
      // no-op: ghi log debug nếu cần
    }
  }
  ```

  - `AdminAttendanceModule` cung cấp `NullAuditAdapter` với token `AUDIT_PORT`.
  - `AdminAttendanceService` inject `@Inject(AUDIT_PORT) private readonly auditPort: AuditPort`.
  - Sau khi update thành công → `await this.auditPort.log({ adminId, sessionId, changes, timestamp })`.
