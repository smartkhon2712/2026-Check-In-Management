# Deployment Architecture - u1-auth

## Runtime Topology

1. Client (Web frontend)

- Calls auth endpoints over HTTPS.

2. Edge/Ingress

- Reverse proxy or load balancer routes /auth/\* traffic to backend service.
- Applies TLS termination and optional edge rate limits.

3. Backend Auth Service

- NestJS auth module inside backend application runtime.
- Executes login/change-password/refresh/logout workflows.

4. Data Layer

- PostgreSQL for user credentials metadata and refresh-session state.
- RDS in production, local Docker PostgreSQL in development.

5. Observability Layer

- Centralized logs and metric exporters.
- Alerting on failure ratio and latency SLO drift.

## Deployment Pipeline Alignment

- Build backend artifact -> deploy to target runtime -> run post-deploy smoke checks for auth endpoints.
- Required smoke checks:
  - login success + failure path
  - refresh token rotation path
  - change-password path

## Availability and Resilience Notes

- Stateless auth runtime enables horizontal scale-out.
- Failure in DB dependency returns controlled error responses (no sensitive leak).
- Refresh token rotation must be atomic at persistence boundary to avoid token race issues.

## Security Boundary Notes

- DB port not publicly exposed.
- Auth secrets rotated operationally and injected at runtime.
- No plaintext credential/token logging.

## Future Evolution Path

- Add Redis session cache if auth throughput grows beyond MVP target.
- Move to autoscaling group/container orchestration when deployment maturity increases.
