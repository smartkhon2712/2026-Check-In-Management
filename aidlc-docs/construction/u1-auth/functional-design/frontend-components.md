# Frontend Components - U1 Auth

## Component Hierarchy

- AuthPageContainer
  - LoginForm
    - LoginIdField
    - PasswordField
    - SubmitButton
  - LoginErrorBanner
- ChangePasswordPage
  - ChangePasswordForm
    - CurrentPasswordField
    - NewPasswordField
    - ConfirmNewPasswordField
    - SubmitButton

## Component Responsibilities

## AuthPageContainer

- Handle auth page-level state and routing.
- Redirect authenticated users away from login page.

## LoginForm

- Collect loginId and password.
- Trigger login API request.
- Disable submit during pending request.

## LoginErrorBanner

- Show generic authentication/validation errors.

## ChangePasswordForm

- Validate local form constraints (required fields, new != current, confirm match).
- Trigger change-password API.

## State Model

- authStatus: idle | submitting | authenticated | error
- loginFormState:
  - loginId: string
  - password: string
- changePasswordFormState:
  - currentPassword: string
  - newPassword: string
  - confirmNewPassword: string
- errorState:
  - code: VALIDATION | AUTH_FAILED | NETWORK
  - message: string

## User Interaction Flows

1. Login flow:
   - User enters loginId/password -> submit -> pending -> success stores tokens -> navigate dashboard.
2. Login failure flow:
   - Submit invalid credentials -> generic error banner -> allow retry.
3. Change password flow:
   - Enter current/new/confirm -> local validation -> submit -> success toast and optional re-login.

## Form Validation Rules

- loginId required
- password required
- currentPassword required for change-password
- newPassword required and must meet minimal pattern
- newPassword must differ from currentPassword
- confirmNewPassword must equal newPassword

## API Integration Points

- POST /auth/login
- POST /auth/change-password
- POST /auth/refresh-token
- POST /auth/logout
