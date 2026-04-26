# Frontend Summary - u1-auth

Implemented components:

- LoginForm
- LoginErrorBanner
- ChangePasswordForm

Implemented service/hook:

- authApi service wrapper for auth endpoints
- useAuth hook for login flow and local token storage

Automation-friendly selectors:

- data-testid added to all interactive elements
  - login-form-submit-button
  - login-form-loginid-input
  - login-form-password-input
  - change-password-form-submit-button
  - change-password-form-current-input
  - change-password-form-new-input
  - change-password-form-confirm-input
