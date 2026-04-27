# Kiến trúc Triển khai (Deployment Architecture) - U2 Users

## Sơ đồ Kiến trúc (Architecture Diagram)

```mermaid
graph TD
    Client[Client Browser / Mobile]
    
    subgraph "Frontend Environment"
        NextJS[Next.js App Server\nUI Quản lý User]
    end
    
    subgraph "Backend Environment"
        NestJS[NestJS API Server\nAuth & Users Module]
    end
    
    subgraph "Data Storage"
        PostgreSQL[(PostgreSQL\nUser Data)]
        Redis[(Redis\nRate Limit Cache)]
    end
    
    Client -->|HTTPS (UI Request)| NextJS
    Client -->|HTTPS (API Request)| NestJS
    NextJS -->|Internal API| NestJS
    
    NestJS -->|Prisma Client| PostgreSQL
    NestJS -->|Throttler Storage| Redis
```

## Text Alternative
Client giao tiếp với hệ thống qua HTTPS. Giao diện Frontend (Next.js) và Backend (NestJS) tiếp tục dùng chung máy chủ như U1. Backend NestJS kết nối đến PostgreSQL để truy xuất dữ liệu nhân sự (Users), đồng thời kết nối đến một instance Redis mới được bổ sung để ghi nhận và kiểm tra Rate Limit.

## Quản lý Môi trường (Environment Variables)
Cần bổ sung các biến môi trường sau cho Backend:
- `REDIS_HOST` (mặc định: `localhost` hoặc tên container)
- `REDIS_PORT` (mặc định: `6379`)
- `REDIS_PASSWORD` (nếu có bảo mật)
