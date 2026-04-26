# NFR Requirements - u1-auth

## NFR Scope

This document defines non-functional requirements for the authentication unit covering login, token lifecycle, and password operations.

## Scalability Requirements

- SR-1: Handle at least 200 concurrent active user sessions at MVP scale without auth service degradation.
- SR-2: Login and refresh endpoints must remain horizontally scalable (stateless application layer).
- SR-3: Session/token revocation metadata should support future distributed cache backing without API contract changes.

## Performance Requirements

- PR-1: Login API p95 response time <= 500ms under normal MVP load.
- PR-2: Refresh-token API p95 response time <= 300ms under normal MVP load.
- PR-3: Change-password API p95 response time <= 600ms due to password hashing overhead.
- PR-4: Password hashing cost factor must balance security and latency (target single hash verify <= 150ms in production baseline).

## Availability Requirements

- AR-1: Target monthly availability for auth endpoints: 99.5% in MVP.
- AR-2: Graceful failure responses for dependency outages (database/token store) with standardized error codes.
- AR-3: No single in-memory session state dependency in application layer (to avoid single-instance lock-in).

## Security Requirements

- SEC-1: Access and refresh token pair issuance is mandatory after successful login.
- SEC-2: Access token TTL must be shorter than refresh token TTL.
- SEC-3: Passwords must be stored and verified using strong one-way hashing (bcrypt or equivalent).
- SEC-4: Authentication failure responses must not reveal whether username/phone exists.
- SEC-5: Refresh token rotation must invalidate previous refresh token identifier.
- SEC-6: All auth endpoints must require HTTPS in production.
- SEC-7: Rate limiting should be applied to login and refresh endpoints to reduce brute-force risk.
- SEC-8: Audit-safe logging: never log plaintext passwords/tokens.

## Reliability Requirements

- RR-1: Input validation failures must return deterministic, documented error payloads.
- RR-2: Token validation failures must be idempotent and side-effect safe.
- RR-3: Logout operation should be safe to call multiple times with same token context.

## Maintainability Requirements

- MR-1: DTO-first contract for all auth APIs.
- MR-2: Business rules must remain centralized in Auth service/use-case layer (minimal controller logic).
- MR-3: Unit tests required for authentication decision branches (success/failure/expiry/rotation).
- MR-4: Config-driven token TTL and secret parameters via environment variables.

## Usability Requirements

- UR-1: Frontend auth errors must be human-readable and actionable.
- UR-2: Invalid credentials use generic message; validation issues identify missing/invalid fields.
- UR-3: Login flow should preserve user input (except password) when recoverable errors occur.

## Monitoring and Observability Requirements

- OBS-1: Track auth success/failure counters by endpoint.
- OBS-2: Track login latency and refresh latency percentile metrics.
- OBS-3: Alert when auth failure ratio exceeds defined threshold over rolling window.

## Compliance and Data Handling

- CD-1: Minimize sensitive data retention in logs and telemetry.
- CD-2: Ensure token secrets are never hardcoded and are rotated operationally.
