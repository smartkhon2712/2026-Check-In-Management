# Application Design Plan

## Scope Context

- Product: Attendance management MVP (frontend + backend + database)
- Roles: Employee, Admin
- Core domains: Auth, Users, Attendance, Admin Attendance
- Architecture baseline: Next.js + NestJS + Prisma + PostgreSQL

## Execution Checklist

- [x] Analyze requirements and user stories context
- [x] Determine application design scope and complexity
- [x] Draft component boundaries and service-layer direction
- [x] Prepare mandatory artifacts list
- [x] Generate context-appropriate design questions
- [x] Log approval prompt in audit.md
- [x] Collect user answers in this plan file
- [x] Analyze answers for ambiguity/contradiction
- [x] Add follow-up questions if required
- [x] Generate application design artifacts
- [x] Present completion message and await approval
- [x] Mark Application Design complete in aidlc-state.md

## Mandatory Design Artifacts

- [x] Generate components.md with component definitions and high-level responsibilities
- [x] Generate component-methods.md with method signatures and I/O contracts
- [x] Generate services.md with service definitions and orchestration patterns
- [x] Generate component-dependency.md with dependency relationships and communication patterns
- [x] Generate application-design.md consolidated view
- [x] Validate design completeness and consistency

## Design Questions

Vui long dien tat ca [Answer]:

## Question 1

Component decomposition cho backend nen theo huong nao?

A) Theo module nghiep vu: auth, users, attendance, admin-attendance
B) Theo technical layer: controllers, services, repositories dung chung
C) Hybrid: module nghiep vu la chinh, technical layer ben trong tung module
X) Other (please describe after [Answer]: tag below)

[Answer]: APPROVED-BYPASS "defaulted to C"

## Question 2

Frontend component boundary cho trang admin va employee nen tach muc nao?

A) Tach hoan toan route group va component theo role
B) Dung chung nhieu component, role-control bang props/guards
C) Hybrid: dung chung base component, tach container theo role
X) Other (please describe after [Answer]: tag below)

[Answer]: APPROVED-BYPASS "defaulted to C"

## Question 3

Kieu method contract cho API service backend?

A) DTO ro rang cho request/response o tat ca endpoint
B) Dung object linh hoat, validate toi thieu
C) DTO cho endpoint critical, endpoint con lai linh hoat
X) Other (please describe after [Answer]: tag below)

[Answer]: APPROVED-BYPASS "defaulted to A"

## Question 4

Service orchestration cho attendance flow nen theo cach nao?

A) AttendanceService trung tam, goi User/Image utility phu tro
B) Tach UseCase service rieng: CheckinUseCase, CheckoutUseCase, HistoryUseCase
C) Controller chua mot phan orchestration de giam do phuc tap service
X) Other (please describe after [Answer]: tag below)

[Answer]: APPROVED-BYPASS "defaulted to B"

## Question 5

Quan ly upload anh evidence trong backend?

A) Adapter luu local duoc truu tuong qua StorageService interface
B) Gan truc tiep local storage trong AttendanceService
C) Dung middleware upload rieng, service chi nhan duong dan
X) Other (please describe after [Answer]: tag below)

[Answer]: APPROVED-BYPASS "defaulted to A"

## Question 6

Dependency communication giua components?

A) Dong bo REST + service call noi bo, khong dung event bus
B) Ket hop REST + domain events cho mot so luong
C) Uu tien event-driven ngay tu MVP
X) Other (please describe after [Answer]: tag below)

[Answer]: APPROVED-BYPASS "defaulted to A"

## Question 7

Muc do future-ready cho auditability (story A3-S1) trong application design?

A) Thiet ke interface/port san cho audit log, chua implement day du
B) Bo qua hoan toan o giai doan design nay
C) Thiet ke day du component audit ngay tu dau
X) Other (please describe after [Answer]: tag below)

[Answer]: APPROVED-BYPASS "defaulted to A"

## Question 8

Chien luoc tach unit cho giai doan Units Planning sap toi?

A) 4 units: Auth, Users, Attendance Employee, Admin Attendance
B) 5 units: Auth, Users, Checkin/Checkout, History, Admin Attendance
C) 3 units: Foundation, Employee Flow, Admin Flow
X) Other (please describe after [Answer]: tag below)

[Answer]: APPROVED-BYPASS "defaulted to B"
