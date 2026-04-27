# Build Instructions - U2 Users

## Prerequisites
- **Build Tool**: Node.js 20+, Yarn / NPM
- **Dependencies**: Tương thích NestJS 11, Prisma 7, Next.js 15
- **Environment Variables**:
  - `DATABASE_URL` (PostgreSQL)
  - `JWT_SECRET`
  - `REDIS_HOST`, `REDIS_PORT` (cho Rate Limiting)

## Build Steps

### 1. Install Dependencies
```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

### 2. Configure Environment
- Đảm bảo database PostgreSQL và Redis đang chạy.
- Đảm bảo Prisma schema đã đồng bộ (`npx prisma db push`).

### 3. Build All Units
```bash
# Backend
cd backend
npm run build

# Frontend
cd frontend
npm run build
```

### 4. Verify Build Success
- **Expected Output**: Cả 2 dự án backend và frontend đều compile không báo lỗi TypeScript.
- **Build Artifacts**: 
  - `backend/dist`
  - `frontend/.next`
