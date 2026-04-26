# Component Dependency

## Dependency Matrix

Legend:

- D = Direct dependency
- O = Optional dependency
- - = No dependency

| From \ To       | Auth | Users | Attendance | AdminAttendance | Storage | Persistence | AuditPort | Frontend |
| --------------- | ---- | ----- | ---------- | --------------- | ------- | ----------- | --------- | -------- |
| Auth            | -    | D     | -          | -               | -       | D           | -         | -        |
| Users           | -    | -     | -          | -               | -       | D           | -         | -        |
| Attendance      | -    | D     | -          | -               | D       | D           | -         | -        |
| AdminAttendance | -    | D     | D          | -               | -       | D           | O         | -        |
| Frontend        | D    | D     | D          | D               | -       | -           | -         | -        |

## Communication Patterns

- Frontend -> Backend: REST/JSON over HTTPS.
- Controller -> Service -> Repository/Storage: synchronous in-process calls.
- Storage access: via StorageService abstraction.
- Audit integration: optional port call from AdminAttendanceService.

## High-level Data Flow

1. Employee login:
   - Frontend -> Auth endpoint -> AuthService -> Users lookup -> token issue.
2. Checkin/Checkout:
   - Frontend upload + GPS -> Attendance service -> StorageService save -> Persistence write.
3. Employee history:
   - Frontend filter -> AttendanceHistoryService -> Persistence query -> response.
4. Admin management:
   - Frontend admin pages -> Users/AdminAttendance services -> Persistence updates.

## Coupling Strategy

- Domain modules are cohesive by business capability.
- Shared technical concerns (storage, persistence, audit port) are abstracted behind interfaces.
- Minimize controller logic to keep orchestration in service layer.
