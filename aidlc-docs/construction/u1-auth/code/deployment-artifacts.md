# Deployment Artifacts - u1-auth

Generated artifacts:

- backend/.env.u1-auth.example
- frontend/.env.u1-auth.example
- backend/prisma/migrations/20260426112000_create_refresh_sessions/migration.sql

Runtime config guidance:

- Set JWT secrets and TTL values in backend env.
- Configure auth throttling window/limits by environment.
- Ensure API_BASE_URL points frontend to backend ingress endpoint.
