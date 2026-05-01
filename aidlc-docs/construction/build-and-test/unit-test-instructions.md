# Unit Test Execution — All Units (U1–U5)

## Runtime

Tests use Node.js built-in test runner via `tsx --test` (no Jest required).

---

## Backend Unit Tests

### Run All Backend Tests

```powershell
cd backend

# U1 — Auth
npx tsx --test ./tests/auth/auth.service.test.ts
npx tsx --test ./tests/auth/auth.controller.test.ts
npx tsx --test ./tests/auth/access-and-role-guards.test.ts
npx tsx --test ./tests/auth/refresh-session.repository.test.ts
npx tsx --test ./tests/auth/seed-users.test.ts

# U2 — Users
npx tsx --test ./tests/users/users.service.test.ts
npx tsx --test ./tests/users/users.controller.test.ts

# U3 — Attendance Check-In/Out
npx tsx --test ./tests/attendance/attendance.service.test.ts

# U4 — (covered by U3 attendance service tests)

# U5 — Admin Attendance Management
npx tsx --test ./tests/admin-attendance/admin-attendance.service.test.ts
```

### Run All Backend Tests (single command)

```powershell
cd backend
npx tsx --test ./tests/**/*.test.ts
```

### Expected Results

| Unit          | File                                 | Tests | Expected |
| ------------- | ------------------------------------ | ----- | -------- |
| U1 Auth       | `auth.service.test.ts`               | ~6    | All pass |
| U1 Auth       | `auth.controller.test.ts`            | ~4    | All pass |
| U1 Auth       | `access-and-role-guards.test.ts`     | ~3    | All pass |
| U1 Auth       | `refresh-session.repository.test.ts` | ~3    | All pass |
| U1 Auth       | `seed-users.test.ts`                 | ~2    | All pass |
| U2 Users      | `users.service.test.ts`              | ~5    | All pass |
| U2 Users      | `users.controller.test.ts`           | ~4    | All pass |
| U3 Attendance | `attendance.service.test.ts`         | 4     | All pass |
| U5 Admin      | `admin-attendance.service.test.ts`   | 7     | All pass |

---

## Frontend Unit Tests

### Run All Frontend Tests

```powershell
cd frontend

# U1 — Auth Forms
npx tsx ./tests/auth/login-form.test.tsx
npx tsx ./tests/auth/change-password-form.test.tsx

# U4 — Employee Attendance History
npx tsx ./tests/attendance/attendance-history.test.ts

# U5 — Admin Attendance Service
npx tsx ./tests/attendance/admin-attendance.test.ts
```

### Expected Results

| Unit       | File                            | Tests | Expected |
| ---------- | ------------------------------- | ----- | -------- |
| U1 Auth    | `login-form.test.tsx`           | ~4    | All pass |
| U1 Auth    | `change-password-form.test.tsx` | ~3    | All pass |
| U4 History | `attendance-history.test.ts`    | ~4    | All pass |
| U5 Admin   | `admin-attendance.test.ts`      | 5     | All pass |

---

## Fix Failing Tests

1. Read the error output — TAP format shows failing assertion + line number.
2. Check the mock setup in the test file matches the service method signature.
3. Re-run the specific test file to confirm fix:
   ```powershell
   npx tsx --test ./tests/auth/auth.service.test.ts
   ```
