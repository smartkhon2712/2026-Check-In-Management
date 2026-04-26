# Component Methods

## Method Signature Conventions

- DTO-first contracts cho request/response.
- Return model-level response DTOs, khong expose persistence internals.

## Auth Module

- login(input: LoginRequestDto): TokenPairResponseDto
- changePassword(userId: string, input: ChangePasswordRequestDto): OperationResultDto
- refreshToken(input: RefreshTokenRequestDto): TokenPairResponseDto
- logout(userId: string, input: LogoutRequestDto): OperationResultDto

## Users Module

- createUser(input: CreateUserRequestDto): UserResponseDto
- updateUser(userId: string, input: UpdateUserRequestDto): UserResponseDto
- deleteUser(userId: string): OperationResultDto
- resetPassword(userId: string, input: ResetPasswordRequestDto): OperationResultDto
- getUserById(userId: string): UserResponseDto
- findByLoginId(loginId: string): UserAuthViewDto

## Attendance Module

- checkin(userId: string, input: CheckinRequestDto, file: EvidenceFileDto): AttendanceSessionResponseDto
- checkout(userId: string, input: CheckoutRequestDto, file: EvidenceFileDto): AttendanceSessionResponseDto
- getHistory(userId: string, query: AttendanceHistoryQueryDto): AttendanceHistoryPageDto
- getActiveSession(userId: string): AttendanceSessionResponseDto | null

## Admin Attendance Module

- getAttendance(query: AdminAttendanceQueryDto): AdminAttendancePageDto
- updateAttendance(attendanceId: string, input: UpdateAttendanceRequestDto): AttendanceSessionResponseDto
- getAttendanceDetail(attendanceId: string): AttendanceSessionResponseDto

## Storage Component

- saveEvidence(input: SaveEvidenceRequestDto): SaveEvidenceResponseDto
- deleteEvidence(path: string): OperationResultDto
- getEvidenceRef(path: string): EvidenceReferenceDto

## Persistence Component

- users.create(data: UserCreatePersistenceDto): UserPersistenceDto
- users.update(userId: string, data: UserUpdatePersistenceDto): UserPersistenceDto
- users.delete(userId: string): void
- users.findById(userId: string): UserPersistenceDto | null
- users.findByLoginId(loginId: string): UserPersistenceDto | null
- attendance.createCheckin(data: AttendanceCheckinPersistenceDto): AttendancePersistenceDto
- attendance.completeCheckout(attendanceId: string, data: AttendanceCheckoutPersistenceDto): AttendancePersistenceDto
- attendance.findActiveByUser(userId: string): AttendancePersistenceDto | null
- attendance.findByUser(query: UserAttendanceQueryPersistenceDto): AttendancePersistenceDto[]
- attendance.findForAdmin(query: AdminAttendanceQueryPersistenceDto): AttendancePersistenceDto[]

## Audit Port (Future-ready)

- recordAttendanceEdit(input: AttendanceEditAuditDto): OperationResultDto

## Note

- Detailed business rules and branching logic will be elaborated in Functional Design stage.
