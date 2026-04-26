# Tech Stack Decisions - u1-auth

## Decision Summary

## TS-1 Auth Framework and Runtime

- Decision: NestJS module architecture for auth domain.
- Rationale: Consistency with approved backend stack and clear separation of controllers/services/guards.

## TS-2 Token Strategy

- Decision: JWT access token + refresh token rotation model.
- Rationale: Explicitly required by approved requirements and functional design.

## TS-3 Password Hashing

- Decision: bcrypt for password hashing and verification.
- Rationale: Widely adopted, mature, and aligned with current stack assumptions.

## TS-4 Validation and Contracts

- Decision: class-validator + DTO schema enforcement for auth requests.
- Rationale: Enforces deterministic API contracts and improves maintainability.

## TS-5 Persistence Access

- Decision: Prisma repository/data-access pattern for user lookup and credential updates.
- Rationale: Matches selected ORM and keeps auth logic storage-agnostic at service boundary.

## TS-6 Revocation and Rotation Metadata

- Decision: Refresh token identifier lifecycle managed by persistence-backed token session table (or equivalent persisted store).
- Rationale: Enables safe rotation/invalidation and future horizontal scaling.

## TS-7 Rate Limiting

- Decision: Apply endpoint-level throttling on login/refresh routes.
- Rationale: Mitigates brute-force and abusive retry behavior.

## TS-8 Frontend Auth Client

- Decision: Frontend API client (Axios) with token refresh interceptor strategy.
- Rationale: Centralizes auth error handling and token renewal flows.

## TS-9 Configuration Management

- Decision: Token secrets, TTLs, and hash cost factors configured via env variables.
- Rationale: Keeps security-sensitive values outside code and supports environment-specific tuning.

## TS-10 Logging and Observability

- Decision: Structured logging with sensitive-field redaction.
- Rationale: Support incident diagnostics without credential/token leakage.

## Deferred/Optional Decisions

- O1: External identity provider integration (deferred).
- O2: Dedicated distributed cache (Redis) for token/session acceleration (optional for MVP scale).
- O3: MFA support (future enhancement).
