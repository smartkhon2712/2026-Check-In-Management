# Integration Test Instructions - Unit 3 (u3-attendance)

## Purpose
Verify the integration between Attendance API and Authentication Guard.

## Test Scenarios

### Scenario 1: Unauthorized Access
- **Description**: Accessing `/attendance/status` without a valid JWT.
- **Expected Results**: 401 Unauthorized response with `AUTH_FAILED` code.

### Scenario 2: Authorized Access
- **Description**: Accessing `/attendance/status` with a valid JWT.
- **Expected Results**: 200 OK response with the user's attendance status.

## Run Integration Tests
Currently, these are manual verification steps or can be automated using `curl` or `postman`.
For local verification:
1. Start the backend: `npm run dev`.
2. Login to get an access token.
3. Call `GET /attendance/status` with the token.
