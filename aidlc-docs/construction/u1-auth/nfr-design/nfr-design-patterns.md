# NFR Design Patterns - u1-auth

## Pattern Selection Summary

## P1 Stateless Auth Service Pattern

- Intent: Horizontal scalability and simplified failover.
- Applied to: Login/refresh/change-password/logout endpoints.
- Design notes:
  - Do not store mutable session state in application memory.
  - Keep token metadata in persistence-backed storage where needed.

## P2 Token Rotation and Revocation Pattern

- Intent: Reduce replay risk and enforce controlled refresh lifecycle.
- Applied to: Refresh-token and logout workflows.
- Design notes:
  - Refresh token identifiers are one-time use and rotated.
  - Old refresh token id is invalidated on rotation.

## P3 Secure Failure Response Pattern

- Intent: Prevent account enumeration and reduce information leakage.
- Applied to: Login and credential failure responses.
- Design notes:
  - Standardized generic authentication error messages.
  - Internal error reasons remain server-side only.

## P4 Edge Rate Limiting Pattern

- Intent: Mitigate brute-force and abuse on auth endpoints.
- Applied to: /auth/login and /auth/refresh-token.
- Design notes:
  - Per-IP and optional per-identifier throttling windows.
  - Burst and sustained limits configurable via env.

## P5 Validation Gateway Pattern

- Intent: Reliability and maintainability through DTO validation.
- Applied to: All auth controller entry points.
- Design notes:
  - Reject invalid payloads early.
  - Ensure deterministic validation error schema.

## P6 Observability Pattern (RED-lite)

- Intent: Monitor request rate, error rate, and duration for auth endpoints.
- Applied to: Auth endpoints and token operations.
- Design notes:
  - Track p95 latency and failure ratio.
  - Emit structured logs with sensitive-field redaction.

## P7 Config Externalization Pattern

- Intent: Operational flexibility and secret hygiene.
- Applied to: JWT secrets, TTL, hash cost, throttle limits.
- Design notes:
  - No hardcoded secrets in source.
  - Environment-specific config profiles.

## P8 Graceful Dependency Failure Pattern

- Intent: Availability and reliability during DB/token store disruptions.
- Applied to: login/refresh/change-password flows.
- Design notes:
  - Return standardized service-unavailable/auth failure codes.
  - Avoid partial side effects in failed token rotations.

## Pattern-to-NFR Traceability

- SR-1/SR-2/SR-3 -> P1, P2, P7
- PR-1/PR-2/PR-3/PR-4 -> P1, P4, P5, P6
- AR-1/AR-2/AR-3 -> P1, P8
- SEC-1..SEC-8 -> P2, P3, P4, P7
- RR-1..RR-3 -> P5, P8
- MR-1..MR-4 -> P5, P7
- OBS-1..OBS-3 -> P6
