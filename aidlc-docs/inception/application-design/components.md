# Components

## Component Catalog

## C1. Frontend Web App (Next.js)

- Purpose: Cung cap giao dien cho Employee va Admin.
- Responsibilities:
  - Authentication UI flow
  - Attendance checkin/checkout UI with GPS + image capture
  - Attendance history UI and filters
  - Admin user management and admin attendance management UI
- Interfaces:
  - Calls backend REST APIs via API client layer
  - Uses route-level guards by role

## C2. API Gateway Layer (NestJS Controllers)

- Purpose: Expose HTTP endpoints cho Auth, Users, Attendance, Admin Attendance.
- Responsibilities:
  - Endpoint routing
  - Request validation binding DTO
  - Response shaping
- Interfaces:
  - Receives HTTP from frontend
  - Delegates to application services

## C3. Auth Module

- Purpose: Quan ly login, token lifecycle, change-password.
- Responsibilities:
  - Validate credentials (username/phone + password)
  - Issue access/refresh tokens
  - Rotate refresh tokens/logout handling
- Interfaces:
  - Depends on Users module and JWT utilities

## C4. Users Module

- Purpose: Quan ly user entity va admin CRUD users.
- Responsibilities:
  - User CRUD
  - Password reset by admin
  - User lookup for auth
- Interfaces:
  - Exposes user management methods to services/controllers
  - Uses persistence component

## C5. Attendance Module

- Purpose: Quan ly checkin/checkout sessions and history.
- Responsibilities:
  - Create checkin record with GPS + image evidence
  - Complete checkout on active session
  - Query personal history by date
  - Enforce validation rules for session integrity
- Interfaces:
  - Uses storage abstraction for evidence image
  - Uses persistence component for attendance data

## C6. Admin Attendance Module

- Purpose: Quan ly attendance records at admin scope.
- Responsibilities:
  - Query all attendance with filters
  - View evidence references
  - Edit checkin/checkout timestamps
- Interfaces:
  - Depends on attendance repository and validation logic

## C7. Storage Component

- Purpose: Truu tuong hoa upload/storage evidence files.
- Responsibilities:
  - Save image files
  - Return storable path/URL
  - Prepare migration path from local storage to object storage
- Interfaces:
  - Exposed as StorageService port

## C8. Persistence Component (Prisma)

- Purpose: Data access for users and attendance.
- Responsibilities:
  - CRUD users
  - CRUD attendance
  - Filtered queries by user/date range
- Interfaces:
  - Prisma client bindings

## C9. Audit Port (Future-ready)

- Purpose: Cung cap extension point cho audit trail (non-MVP mandatory).
- Responsibilities:
  - Define contract for recording admin edit events
- Interfaces:
  - Called from Admin Attendance service when enabled
