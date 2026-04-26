# Business Logic Model - U1 Auth

## Core Workflows

## WF-1 Login (username/phone + password)

1. Receive LoginRequestDto(loginId, password).
2. Normalize loginId to LoginIdentifier.
3. Resolve user by loginId via Users lookup.
4. Verify password against passwordHash.
5. If valid, issue token pair (access + refresh).
6. Return TokenPairResponseDto.

## WF-2 Login Validation Failure

1. Validate input fields.
2. If loginId/password missing -> return validation error.
3. If user not found or password mismatch -> return authentication failure.

## WF-3 Change Password

1. Authenticate user context from access token.
2. Receive ChangePasswordRequestDto(currentPassword, newPassword).
3. Verify currentPassword.
4. Validate new password policy.
5. Hash new password and update user credentials.
6. Return operation success.

## WF-4 Refresh Token

1. Receive RefreshTokenRequestDto(refreshToken).
2. Validate signature, expiry, and token id legitimacy.
3. Load user context.
4. Issue new token pair (rotation).
5. Return new tokens.

## WF-5 Logout

1. Receive logout request with user context.
2. Invalidate current refresh token id (or rotate to revoked state).
3. Return operation success.

## State Transitions

- Anonymous -> Authenticated (after successful WF-1)
- Authenticated -> Authenticated (WF-4 rotation)
- Authenticated -> Anonymous (WF-5 logout)
