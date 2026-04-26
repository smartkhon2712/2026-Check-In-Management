# Logical Components - u1-auth NFR Design

## Component Model

## LC1 API Edge Throttle

- Responsibility:
  - Enforce rate limits for auth endpoints.
- Interfaces:
  - Input: HTTP requests on auth routes
  - Output: allowed request or throttled response
- Key NFRs:
  - Security (SEC-7), Performance protection

## LC2 Auth Controller Validation Layer

- Responsibility:
  - DTO schema validation and request normalization.
- Interfaces:
  - Input: raw request payload
  - Output: validated command DTO
- Key NFRs:
  - Reliability (RR-1), Maintainability (MR-1)

## LC3 Auth Use Case Engine

- Responsibility:
  - Execute login/change-password/refresh/logout workflows.
  - Apply business and security decision rules.
- Interfaces:
  - Input: validated commands + identity context
  - Output: token pair or operation result
- Key NFRs:
  - Performance, Security, Reliability

## LC4 Credential Security Adapter

- Responsibility:
  - Hash and verify password credentials using configured cost factors.
- Interfaces:
  - verify(plain, hash), hash(plain)
- Key NFRs:
  - Security (SEC-3), Performance (PR-4)

## LC5 Token Provider

- Responsibility:
  - Issue and verify JWT tokens with configured TTL/claims.
- Interfaces:
  - signAccess, signRefresh, verifyToken
- Key NFRs:
  - Security (SEC-1, SEC-2), Maintainability (MR-4)

## LC6 Refresh Token Session Store

- Responsibility:
  - Persist refresh token identifiers for rotation and revocation checks.
- Interfaces:
  - createSession, rotateSession, revokeSession, validateSession
- Key NFRs:
  - Scalability (SR-3), Security (SEC-5), Reliability (RR-2)

## LC7 Auth Observability Adapter

- Responsibility:
  - Publish auth metrics and structured logs.
- Interfaces:
  - recordMetric, logEvent (redacted)
- Key NFRs:
  - Observability (OBS-1..OBS-3), Compliance (CD-1)

## LC8 Configuration Provider

- Responsibility:
  - Centralize secure loading of secrets and NFR runtime parameters.
- Interfaces:
  - getJwtSecret, getTtlConfig, getHashCost, getThrottlePolicy
- Key NFRs:
  - Maintainability (MR-4), Compliance (CD-2)

## Interaction Flow (NFR-centric)

1. Request -> LC1 throttle check
2. Payload -> LC2 validation
3. Auth operation -> LC3 orchestration
4. Credential/token operations via LC4 + LC5 + LC6
5. Metrics/logs emitted via LC7
6. Runtime params resolved from LC8

## Deployment-Neutral Notes

- Logical components are technology-agnostic boundaries; concrete implementations are selected in infrastructure/code stages.
- LC6 can be backed by database table in MVP and migrated to cache-backed store later without contract changes.
