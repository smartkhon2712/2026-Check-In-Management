export type LoginErrorBannerView = {
  testId: "login-form-error-banner";
  role: "alert";
  text: string;
};

export function getLoginErrorBanner(
  message: string | null,
): LoginErrorBannerView | null {
  if (!message) {
    return null;
  }
  return {
    testId: "login-form-error-banner",
    role: "alert",
    text: message,
  };
}
