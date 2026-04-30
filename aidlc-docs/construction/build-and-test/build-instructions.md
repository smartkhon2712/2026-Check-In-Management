# Build Instructions - Unit 3 (u3-attendance)

## Prerequisites
- **Node.js**: v18+
- **Database**: PostgreSQL (Prisma)
- **Environment Variables**:
  - `DATABASE_URL`: Connection string for PostgreSQL
  - `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_REGION`, `AWS_S3_BUCKET_NAME`: (Optional) for S3 storage
  - `USE_LOCAL_STORAGE`: Set to `true` to use local disk fallback

## Build Steps

### 1. Install Dependencies
```bash
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure Database
```bash
cd backend
npx prisma generate
npx prisma db push
```

### 3. Build Backend
```bash
cd backend
npm run build
```

### 4. Build Frontend
```bash
cd frontend
npm run build
```

## Troubleshooting
- **Prisma Drift**: If prisma complains about drift, use `npx prisma db push --accept-data-loss` (only in dev).
- **Missing UI components**: Ensure shadcn UI components are added if build fails with module not found for `@/components/ui/*`.
