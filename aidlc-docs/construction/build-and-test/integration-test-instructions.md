# Integration Test Instructions — All Units (U1–U5)

## Purpose

Verify all API endpoints work end-to-end with a running backend and real database.

---

## Environment Setup

### 1. Start Database and Backend

```powershell
# Terminal 1 — database
docker compose up -d
docker compose ps   # wait for healthy

# Terminal 2 — backend
cd backend
npx prisma migrate deploy
yarn dev    # http://localhost:4000
```

### 2. Seed Default Accounts

The backend auto-seeds on startup:

- **Admin**: username `admin` / password `Admin@123`
- **Employee**: username `employee1` / password `Employee@123`

---

## Integration Scenarios

### Scenario 1: U1 — Authentication Flow

**Obtain tokens:**

```powershell
# Login
$login = Invoke-RestMethod -Method POST -Uri "http://localhost:4000/auth/login" `
  -ContentType "application/json" `
  -Body '{"username":"employee1","password":"Employee@123"}'

$accessToken = $login.accessToken
$refreshToken = $login.refreshToken

# Refresh token
Invoke-RestMethod -Method POST -Uri "http://localhost:4000/auth/refresh" `
  -ContentType "application/json" `
  -Body "{`"refreshToken`":`"$refreshToken`"}"

# Logout
Invoke-RestMethod -Method POST -Uri "http://localhost:4000/auth/logout" `
  -ContentType "application/json" `
  -Body "{`"refreshToken`":`"$refreshToken`"}"
```

**Expected**: Login → 200 with `accessToken` + `refreshToken`. Refresh → 200 new tokens. Logout → 200.

---

### Scenario 2: U1 — Unauthorized Access Blocked

```powershell
# No token — should fail
try {
  Invoke-RestMethod -Uri "http://localhost:4000/attendance/status"
} catch {
  Write-Host "Expected 401:" $_.Exception.Response.StatusCode
}
```

**Expected**: 401 Unauthorized.

---

### Scenario 3: U2 — User Management (Admin only)

```powershell
# Login as admin
$admin = Invoke-RestMethod -Method POST -Uri "http://localhost:4000/auth/login" `
  -ContentType "application/json" `
  -Body '{"username":"admin","password":"Admin@123"}'
$adminToken = $admin.accessToken

$headers = @{ Authorization = "Bearer $adminToken" }

# List users
Invoke-RestMethod -Uri "http://localhost:4000/users" -Headers $headers

# Create employee
$newUser = Invoke-RestMethod -Method POST -Uri "http://localhost:4000/users" `
  -ContentType "application/json" -Headers $headers `
  -Body '{"username":"emp2","password":"Test@1234","fullName":"Test Employee","phone":"0900000099"}'

Write-Host "Created user ID:" $newUser.id

# Update user
Invoke-RestMethod -Method PATCH -Uri "http://localhost:4000/users/$($newUser.id)" `
  -ContentType "application/json" -Headers $headers `
  -Body '{"fullName":"Updated Name"}'

# Delete user
Invoke-RestMethod -Method DELETE -Uri "http://localhost:4000/users/$($newUser.id)" `
  -Headers $headers
```

**Expected**: All operations return 200/201. Employee cannot access `/users` (403).

---

### Scenario 4: U3 — Attendance Check-In / Check-Out

```powershell
$empLogin = Invoke-RestMethod -Method POST -Uri "http://localhost:4000/auth/login" `
  -ContentType "application/json" `
  -Body '{"username":"employee1","password":"Employee@123"}'
$empToken = $empLogin.accessToken
$headers = @{ Authorization = "Bearer $empToken" }

# Check status (no active session)
Invoke-RestMethod -Uri "http://localhost:4000/attendance/status" -Headers $headers

# Check in
Invoke-RestMethod -Method POST -Uri "http://localhost:4000/attendance/checkin" `
  -ContentType "application/json" -Headers $headers `
  -Body '{"latitude":10.7769,"longitude":106.7009}'

# Check status (open session)
Invoke-RestMethod -Uri "http://localhost:4000/attendance/status" -Headers $headers

# Check out
Invoke-RestMethod -Method POST -Uri "http://localhost:4000/attendance/checkout" `
  -ContentType "application/json" -Headers $headers `
  -Body '{"latitude":10.7769,"longitude":106.7009}'
```

**Expected**: Status → `{ status: 'NO_SESSION' }` before; `{ status: 'CHECKED_IN' }` after check-in; session completes on check-out.

---

### Scenario 5: U4 — Employee Attendance History

```powershell
# Reuse empToken from Scenario 4
$headers = @{ Authorization = "Bearer $empToken" }

Invoke-RestMethod -Uri "http://localhost:4000/attendance/history" -Headers $headers
Invoke-RestMethod -Uri "http://localhost:4000/attendance/history?page=1&limit=10" -Headers $headers
```

**Expected**: Returns paginated list with at least the session from Scenario 4.

---

### Scenario 6: U5 — Admin Attendance Management

```powershell
# Reuse adminToken from Scenario 3
$headers = @{ Authorization = "Bearer $adminToken" }

# List all sessions
$list = Invoke-RestMethod -Uri "http://localhost:4000/admin/attendance" -Headers $headers
Write-Host "Total sessions:" $list.total

# Filter by date
Invoke-RestMethod -Uri "http://localhost:4000/admin/attendance?startDate=2026-05-01&endDate=2026-05-31" `
  -Headers $headers

# Get session ID from list
$sessionId = $list.data[0].sessionId

# Update timestamps (if session is COMPLETED)
Invoke-RestMethod -Method PATCH -Uri "http://localhost:4000/admin/attendance/$sessionId" `
  -ContentType "application/json" -Headers $headers `
  -Body '{"checkinTime":"2026-05-01T01:00:00.000Z"}'

# Employee cannot access admin endpoint
$empHeaders = @{ Authorization = "Bearer $empToken" }
try {
  Invoke-RestMethod -Uri "http://localhost:4000/admin/attendance" -Headers $empHeaders
} catch {
  Write-Host "Expected 403:" $_.Exception.Response.StatusCode
}
```

**Expected**: Admin sees all sessions. PATCH updates timestamp. Employee gets 403.

---

## Cleanup

```powershell
docker compose stop    # stops DB (keeps data)
# or
docker compose down    # removes containers (keeps volume)
# or
docker compose down -v # removes everything including data
```
