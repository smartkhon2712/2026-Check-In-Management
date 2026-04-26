# Unit of Work

## Greenfield Code Organization Strategy

- Workspace root:
  - frontend/
  - backend/
- Backend module pattern:
  - backend/src/modules/auth
  - backend/src/modules/users
  - backend/src/modules/attendance (checkin/checkout + history sub-services)
  - backend/src/modules/admin-attendance
- Frontend route pattern:
  - frontend/app/login
  - frontend/app/attendance
  - frontend/app/admin

## Units

## U1 - Auth + Admin Access Baseline Unit

- Responsibility:
  - Login by username/phone
  - JWT access/refresh lifecycle
  - Change password and logout
  - Role/permission baseline for admin-protected endpoints
  - Bootstrap initial admin account for user provisioning workflows
- Main backend modules:
  - auth module
  - token utilities
- Main frontend scope:
  - login flow and auth session bootstrap
- Primary outputs:
  - auth endpoints, DTOs, token guards/helpers, admin access guard policy

## U2 - Users Unit

- Responsibility:
  - Admin CRUD users
  - Admin reset password
  - Requires admin access baseline from U1 before create/update/delete operations are enabled
- Main backend modules:
  - users module
- Main frontend scope:
  - admin user management screens
- Primary outputs:
  - user endpoints, DTOs, validations

## U3 - Attendance Checkin/Checkout Unit

- Responsibility:
  - Employee checkin and checkout with GPS + image evidence
  - Session integrity validations
- Main backend modules:
  - attendance checkin/checkout services
  - storage adapter integration
- Main frontend scope:
  - attendance action forms and image upload
- Primary outputs:
  - checkin/checkout endpoints, storage integration

## U4 - Attendance History Unit

- Responsibility:
  - Employee attendance history and date filtering
- Main backend modules:
  - attendance history query service
- Main frontend scope:
  - history list and date filter views
- Primary outputs:
  - history endpoint, query/pagination contracts

## U5 - Admin Attendance Unit

- Responsibility:
  - Admin list/filter/view evidence/edit attendance records
  - Optional future audit hook contract
- Main backend modules:
  - admin-attendance service
  - optional audit port integration
- Main frontend scope:
  - admin attendance management screens
- Primary outputs:
  - admin attendance endpoints and update validations

## Validation Notes

- All mandatory stories are covered by exactly one primary unit.
- Cross-cutting concerns (auth guard, DTO validation, storage abstraction) are shared utilities, not standalone units.
