# Services

## Service Layer Overview

Service layer follows domain-oriented orchestration:

- AuthService
- UserManagementService
- AttendanceCheckinService
- AttendanceCheckoutService
- AttendanceHistoryService
- AdminAttendanceService
- EvidenceStorageService

## S1. AuthService

- Responsibilities:
  - Authenticate by username/phone + password
  - Issue and refresh JWT token pairs
  - Change password and logout flow
- Collaborators:
  - Users module
  - Token provider
  - Password hash provider

## S2. UserManagementService

- Responsibilities:
  - Admin CRUD user lifecycle
  - Reset password
- Collaborators:
  - Users module

## S3. AttendanceCheckinService

- Responsibilities:
  - Validate checkin input
  - Store checkin evidence via storage service
  - Create checkin session record
- Collaborators:
  - Attendance module
  - EvidenceStorageService

## S4. AttendanceCheckoutService

- Responsibilities:
  - Validate active session and checkout data
  - Store checkout evidence
  - Complete session record
- Collaborators:
  - Attendance module
  - EvidenceStorageService

## S5. AttendanceHistoryService

- Responsibilities:
  - Query personal attendance history with date filters
- Collaborators:
  - Attendance module

## S6. AdminAttendanceService

- Responsibilities:
  - Query all attendance with admin filters
  - Update checkin/checkout timestamps
  - Invoke optional audit port when configured
- Collaborators:
  - Admin Attendance module
  - Audit port (optional)

## S7. EvidenceStorageService

- Responsibilities:
  - Encapsulate local storage implementation details
  - Provide storage-agnostic interface for future S3 migration
- Collaborators:
  - Storage component implementation

## Orchestration Patterns

- HTTP request enters controller -> mapped DTO -> service orchestration -> persistence/storage -> response DTO.
- Cross-service communication remains synchronous in MVP.
- No event bus in MVP; future extension point retained through Audit port.
