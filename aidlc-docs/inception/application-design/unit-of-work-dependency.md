# Unit of Work Dependency

## Dependency Matrix

Legend:

- D = Depends on
- - = No direct dependency

| Unit                     | U1 Auth + Admin Baseline | U2 Users | U3 Checkin/Checkout | U4 History | U5 Admin Attendance |
| ------------------------ | ------------------------ | -------- | ------------------- | ---------- | ------------------- |
| U1 Auth + Admin Baseline | -                        | -        | -                   | -          | -                   |
| U2 Users                 | D                        | -        | -                   | -          | -                   |
| U3 Checkin/Checkout      | D                        | D        | -                   | -          | -                   |
| U4 History               | D                        | -        | D                   | -          | -                   |
| U5 Admin Attendance      | D                        | D        | D                   | D          | -                   |

## Build and Implementation Order

1. U1 Auth + Admin Baseline (identity, roles/permissions, bootstrap admin account)
2. U2 Users (depends on admin access control for create/update/delete flows)
3. U3 Checkin/Checkout (depends on auth and users)
4. U4 History (depends on attendance session data)
5. U5 Admin Attendance (depends on previous attendance and auth/users)

## Integration Contracts

- Auth and Admin access control contract required before protected unit APIs are validated.
- Attendance persistence schema shared between U3, U4, U5.
- StorageService contract required by U3 and consumed indirectly by U5 (evidence viewing references).

## Risk Hotspots

- Token guard consistency across all protected endpoints.
- Timezone consistency for filters and update validations.
- Session state integrity when multiple checkin/checkout flows occur per day.
