# Unit Test Execution - Unit 3 (u3-attendance)

## Run Unit Tests

### Backend Unit Tests
```bash
cd backend
npx tsx --test ./tests/attendance/attendance.service.test.ts
```

### Expected Results
- **AttendanceService**: 4/4 tests passed (getStatus, checkIn, checkIn integrity, checkOut).

## Review Test Results
- **Test Report**: Output to console in TAP format.
- **Coverage**: Logic coverage for session integrity and storage fallback.
