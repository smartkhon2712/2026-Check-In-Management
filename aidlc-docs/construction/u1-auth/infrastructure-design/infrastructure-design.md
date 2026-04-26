# Infrastructure Design - u1-auth

## Service Mapping

## Compute

- Auth API runtime:
  - Dev: NestJS process in local Docker/container or local node runtime.
  - Prod: Backend service deployed on AWS EC2 (per steering baseline) with process manager/containerized service.

## Storage

- Primary data store:
  - PostgreSQL (local Docker in dev, AWS RDS in prod).
- Token session/revocation metadata:
  - MVP: Persist in PostgreSQL table.
  - Future: Optional migration to Redis for lower-latency rotation checks.

## Networking

- Public entry:
  - HTTPS endpoint exposed via reverse proxy / load balancer.
- Internal flow:
  - Auth service to RDS in private network path/security group allowlist.

## Security Controls

- TLS enforcement for all external auth endpoints.
- JWT secrets and hash cost config in environment variables/secret store.
- Security groups/firewall rules restrict DB access to backend service only.
- Endpoint throttling policy on login and refresh routes.

## Observability

- Application logs:
  - Structured logs with redaction for credentials/tokens.
- Metrics:
  - login success/failure counts, refresh failure counts, p95 latency per endpoint.
- Alerts:
  - auth failure ratio threshold breach
  - sustained latency regression for login/refresh

## Environment Strategy

- Dev:
  - Local database + local backend runtime
  - Simplified secret management via local env files
- Staging/Prod:
  - EC2 backend, RDS PostgreSQL, secured env/secret injection
  - HTTPS and production-grade logging/monitoring enabled

## Shared Infrastructure Considerations

- Auth unit reuses shared backend runtime, database cluster, and monitoring stack.
- No additional dedicated queue/cache infrastructure required for MVP.
