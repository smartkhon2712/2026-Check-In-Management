# Requirements Document

## Intent Analysis Summary

- User request: Using AI-DLC, hay implement theo steering
- Request type: New Project
- Scope estimate: System-wide (frontend + backend + database)
- Complexity estimate: Moderate to Complex
- Requirements depth: Standard

## Project Context

The system is an attendance management web application with 2 main roles:

- Employee: login, checkin/checkout with GPS and evidence image, attendance history
- Admin: manage users, manage attendance records, and system oversight

## Confirmed Functional Requirements

### FR-01 Authentication

- The system must support login using username or phone number with password.
- The system must support change password.
- The system must implement JWT access token and refresh token flow.
- The system must provide a default seeded admin account at database initialization.

### FR-02 User and Role Management

- The system must support 2 roles: admin and employee.
- Admin must be able to create, update, delete user accounts.
- Admin must be able to reset user passwords.

### FR-03 Attendance Capture

- The system must support multiple checkin/checkout sessions per employee per day.
- Checkin and checkout actions must store timestamp and GPS coordinates.
- Geofence is not enforced; GPS is stored for records only.
- Evidence image is required for both checkin and checkout.

### FR-04 Attendance History and Query

- Employee must be able to view own attendance history and filter by date.
- Admin must be able to view all attendance records.
- Admin must be able to filter attendance by employee and date range.
- Admin must be able to view evidence images linked to attendance events.

### FR-05 Attendance Adjustment

- Admin is allowed to edit checkin/checkout date-time information.
- Current decision allows unrestricted admin edits (no mandatory audit trail in this iteration).

### FR-06 Storage Behavior

- During MVP, evidence images are stored locally in development and production.
- S3 integration is deferred to a later stage.

## Confirmed Non-Functional Requirements

### NFR-01 Performance

- MVP target: support up to 200 concurrent users with stability priority.

### NFR-02 Timezone and Date Handling

- System timezone is fixed to Asia/Ho_Chi_Minh.
- Date-time processing and display are standardized to this timezone in MVP.

### NFR-03 Test Strategy

- Priority is backend unit tests for core logic.
- Integration tests and frontend automated tests are out of initial required scope.

### NFR-04 Security Baseline Scope

- Security Baseline extension is opted out for this project at current stage.
- Security practices should still follow framework defaults, but extension rules are not blocking constraints.

### NFR-05 Property-Based Testing Scope

- Property-Based Testing extension is opted out for this project at current stage.

## API and Architecture Direction (From Steering + Confirmed Answers)

- Frontend: Next.js App Router + TypeScript.
- Backend: NestJS + Prisma + PostgreSQL.
- Architecture target: frontend and backend split, deployed separately.
- Core API domains:
  - Auth: login, change-password, refresh-token, logout
  - Users: CRUD for admin
  - Attendance: checkin, checkout, history
  - Admin Attendance: query and update records

## Out of Scope for This Iteration

- Mandatory geofence enforcement.
- S3 as mandatory storage in MVP.
- Property-based testing rollout.
- Security extension mandatory gates.

## Risks and Follow-Up Notes

- Allowing unrestricted admin edits without audit trail can impact data traceability and compliance.
- Local image storage in production MVP introduces scalability and backup risk; a migration path to object storage should be planned.
- Multi-session attendance per day requires careful validation rules to avoid inconsistent checkin/checkout pairing.
