import type { getLoginErrorBanner } from "./LoginErrorBanner";

export type LoginFormState = {
  loginId: string;
  password: string;
  loading: boolean;
  error: string | null;
};

export type LoginFormView = {
  formTestId: "login-form";
  loginIdInputTestId: "login-form-loginid-input";
  passwordInputTestId: "login-form-password-input";
  submitButtonTestId: "login-form-submit-button";
  submitLabel: string;
  errorBanner: ReturnType<typeof getLoginErrorBanner>;
};
