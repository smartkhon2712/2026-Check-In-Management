# Phương thức của Component (Component Methods)

## Quy ước Chữ ký Phương thức (Method Signature Conventions)

- Hợp đồng DTO-first cho mọi request/response.
- Trả về DTO ở mức model (model-level response DTOs), không để lộ cấu trúc lưu trữ nội bộ (persistence internals).

## Module Auth (Auth Module)

- `login(input: LoginRequestDto): TokenPairResponseDto`
- `changePassword(userId: string, input: ChangePasswordRequestDto): OperationResultDto`
- `refreshToken(input: RefreshTokenRequestDto): TokenPairResponseDto`
- `logout(userId: string, input: LogoutRequestDto): OperationResultDto`

## Module Quản lý Người dùng (Users Module)

- `createUser(input: CreateUserRequestDto): UserResponseDto`
- `updateUser(userId: string, input: UpdateUserRequestDto): UserResponseDto`
- `deleteUser(userId: string): OperationResultDto`
- `resetPassword(userId: string, input: ResetPasswordRequestDto): OperationResultDto`
- `getUserById(userId: string): UserResponseDto`
- `findByLoginId(loginId: string): UserAuthViewDto`

## Module Chấm công (Attendance Module)

- `checkin(userId: string, input: CheckinRequestDto, file: EvidenceFileDto): AttendanceSessionResponseDto`
- `checkout(userId: string, input: CheckoutRequestDto, file: EvidenceFileDto): AttendanceSessionResponseDto`
- `getHistory(userId: string, query: AttendanceHistoryQueryDto): AttendanceHistoryPageDto`
- `getActiveSession(userId: string): AttendanceSessionResponseDto | null`

## Module Quản lý Chấm công của Admin (Admin Attendance Module)

- `getAttendance(query: AdminAttendanceQueryDto): AdminAttendancePageDto`
- `updateAttendance(attendanceId: string, input: UpdateAttendanceRequestDto): AttendanceSessionResponseDto`
- `getAttendanceDetail(attendanceId: string): AttendanceSessionResponseDto`

## Component Lưu trữ File (Storage Component)

- `saveEvidence(input: SaveEvidenceRequestDto): SaveEvidenceResponseDto`
- `deleteEvidence(path: string): OperationResultDto`
- `getEvidenceRef(path: string): EvidenceReferenceDto`

## Component Dữ liệu (Persistence Component)

- `users.create(data: UserCreatePersistenceDto): UserPersistenceDto`
- `users.update(userId: string, data: UserUpdatePersistenceDto): UserPersistenceDto`
- `users.delete(userId: string): void`
- `users.findById(userId: string): UserPersistenceDto | null`
- `users.findByLoginId(loginId: string): UserPersistenceDto | null`
- `attendance.createCheckin(data: AttendanceCheckinPersistenceDto): AttendancePersistenceDto`
- `attendance.completeCheckout(attendanceId: string, data: AttendanceCheckoutPersistenceDto): AttendancePersistenceDto`
- `attendance.findActiveByUser(userId: string): AttendancePersistenceDto | null`
- `attendance.findByUser(query: UserAttendanceQueryPersistenceDto): AttendancePersistenceDto[]`
- `attendance.findForAdmin(query: AdminAttendanceQueryPersistenceDto): AttendancePersistenceDto[]`

## Cổng Audit - Sẵn sàng cho tương lai (Audit Port)

- `recordAttendanceEdit(input: AttendanceEditAuditDto): OperationResultDto`

## Ghi chú

- Chi tiết các quy tắc nghiệp vụ và logic phân nhánh sẽ được mô tả sâu hơn ở bước Functional Design.
