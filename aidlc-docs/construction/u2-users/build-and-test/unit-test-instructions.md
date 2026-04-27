# Unit Test Execution - U2 Users

## Run Unit Tests

### 1. Execute All Unit Tests
```bash
# Backend
cd backend
npx tsx --test ./tests/users/*.test.ts

# Frontend
cd frontend
npm run test
```

### 2. Review Test Results
- **Expected**: Tất cả tests phải passed (0 failures).
- Các luồng chính (CRUD User, Pagination, Soft Delete) đều được mô phỏng với mock Prisma.

### 3. Fix Failing Tests
Nếu tests fail, kiểm tra import đúng tên Decorator (`RequireRoles` thay vì `Roles`) và kiểm tra Prisma mock.
