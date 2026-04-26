# U1 Auth Code Generation Plan

## Unit Context

- Unit: u1-auth
- Stories implemented by this unit:
  - E1-S1, E1-S2, E1-E1, E1-S3
- Dependencies:
  - U2 Users (user identity lookup)
- Expected interfaces/contracts:
  - Auth REST endpoints: login, change-password, refresh-token, logout
  - DTO-first request/response contracts
- Database entities owned/used:
  - users (owned by U2, consumed here)
  - refresh token session metadata (owned by U1)
- Service boundary:
  - Auth service/use-case orchestration only; minimal controller logic

## Code Location Decision

- Workspace root code paths (greenfield multi-unit monolith style):
  - backend/src/u1-auth/
  - backend/tests/u1-auth/
  - frontend/src/u1-auth/ (UI auth helpers/components)
  - frontend/tests/u1-auth/
- Documentation summary path:
  - aidlc-docs/construction/u1-auth/code/

## Part 1 - Planning Progress

- [x] Step 1: Analyze unit context and dependencies
- [x] Step 2: Determine code locations and structure
- [x] Step 3: Define detailed generation sequence
- [x] Step 4: Create executable plan document
- [x] Step 5: Prepare plan summary for approval
- [x] Step 6: Log approval prompt in audit
- [x] Step 7: Wait for explicit approval
- [x] Step 8: Record approval response
- [x] Step 9: Update state for Part 1 completion

## Part 2 - Generation Steps

- [x] Step 10: Project structure setup
  - Create backend/src/u1-auth/{controllers,services,dto,guards,entities,repositories,utils}
  - Create backend/tests/u1-auth/
  - Create frontend/src/u1-auth/{components,services,hooks}
  - Create frontend/tests/u1-auth/
  - Story mapping: E1-S1, E1-S2, E1-E1, E1-S3

- [x] Step 11: Business logic generation
  - Implement auth use-case services:
    - login by username/phone
    - change password
    - refresh token rotation
    - logout revocation
  - Implement domain/value objects and token session model
  - Story mapping: E1-S1, E1-S2, E1-S3

- [x] Step 12: Business logic unit tests
  - Success/failure paths for login
  - Validation error path for missing input
  - Change-password rule checks
  - Refresh rotation and logout idempotency checks
  - Story mapping: E1-S1, E1-S2, E1-E1, E1-S3

- [x] Step 13: API layer generation
  - Implement /auth/login, /auth/change-password, /auth/refresh-token, /auth/logout
  - DTO validation and deterministic error mapping
  - Rate-limit hooks for login/refresh
  - Story mapping: E1-S1, E1-S2, E1-E1, E1-S3

- [x] Step 14: API layer unit tests
  - Endpoint contract tests for request/response DTOs
  - Generic auth failure non-enumeration behavior
  - Story mapping: E1-S1, E1-S2, E1-E1

- [x] Step 15: Repository/data-access generation
  - Implement user lookup adapter usage
  - Implement refresh session persistence adapter
  - Story mapping: E1-S1, E1-S2, E1-S3

- [x] Step 16: Repository unit tests
  - Session create/rotate/revoke checks
  - Failure-mode behavior on invalid sessions
  - Story mapping: E1-S3

- [x] Step 17: Frontend auth components generation
  - Login form, error banner, change-password form
  - API service wrapper with token refresh handling
  - Add stable data-testid attributes to interactive elements
  - Story mapping: E1-S1, E1-S2, E1-E1, E1-S3

- [x] Step 18: Frontend unit tests
  - Form validation and submit behavior
  - Error rendering and retry
  - Story mapping: E1-E1, E1-S3

- [x] Step 19: Database migration scripts
  - Create token session/revocation table migration
  - Story mapping: E1-S3

- [x] Step 20: Documentation generation
  - Create aidlc-docs/construction/u1-auth/code/business-logic-summary.md
  - Create aidlc-docs/construction/u1-auth/code/api-layer-summary.md
  - Create aidlc-docs/construction/u1-auth/code/frontend-summary.md

- [x] Step 21: Deployment artifacts generation
  - Auth-related env variable templates
  - Runtime config notes for throttling/hash/token TTL

- [x] Step 22: Final traceability and completion
  - Mark story coverage done for E1-S1, E1-S2, E1-E1, E1-S3
  - Validate interfaces with U2 dependency assumptions
  - Prepare completion summary

## Estimated Scope

- Total execution steps in generation: 13 (Step 10 to Step 22)
- Estimated output: backend auth module + tests + frontend auth UI slice + docs + migration + config artifacts

## Update Execution - Admin Access Baseline Alignment

- [x] Step U1-1: Re-load updated unit-of-work artifacts and identify scope deltas for U1
- [x] Step U1-2: Implement reusable access-token and role policy baseline in u1-auth
- [x] Step U1-3: Align change-password flow to authenticated user context from access token
- [x] Step U1-4: Add/adjust U1 unit tests for access and role guard behavior
- [x] Step U1-5: Run u1-auth test suite and capture validation result

## Update Execution - Admin Seed and README Guidance

- [x] Step U1-6: Implement configurable admin seed for U1 auth bootstrap users
- [x] Step U1-7: Add environment-template variables for seed account configuration
- [x] Step U1-8: Add seed account verification test in u1-auth test suite
- [x] Step U1-9: Update root README with admin seed credentials and override instructions
- [x] Step U1-10: Re-run u1-auth tests and confirm green status

## Update Execution - Login INTERNAL_ERROR Fix

- [x] Step U1-11: Reproduce and identify login error path causing INTERNAL_ERROR
- [x] Step U1-12: Harden auth service input validation for undefined login/refresh/logout payloads
- [x] Step U1-13: Add regression tests for missing login payload handling
- [x] Step U1-14: Re-run u1-auth test suite and confirm green status

## Update Execution - Persistent Login 500 Runtime Fix

- [x] Step U1-15: Reproduce persistent 500 on active runtime and isolate stack trace in HTTP path
- [x] Step U1-16: Fix explicit Nest DI injection for controller/guard constructors under tsx runtime
- [x] Step U1-17: Validate /auth/login HTTP path returns 200 with seeded admin credentials
- [x] Step U1-18: Re-run u1-auth test suite and confirm green status after DI fix
