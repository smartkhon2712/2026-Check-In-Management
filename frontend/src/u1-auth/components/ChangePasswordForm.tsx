import { authApi } from "../services/authApi";

export type ChangePasswordState = {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
  message: string | null;
};

export type ChangePasswordView = {
  formTestId: "change-password-form";
  currentInputTestId: "change-password-form-current-input";
  newInputTestId: "change-password-form-new-input";
  confirmInputTestId: "change-password-form-confirm-input";
  submitButtonTestId: "change-password-form-submit-button";
  messageTestId: "change-password-form-message";
  message: string | null;
};

export function createChangePasswordState(): ChangePasswordState {
  return {
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    message: null,
  };
}

export async function submitChangePassword(
  state: ChangePasswordState,
): Promise<void> {
  if (state.newPassword !== state.confirmPassword) {
    state.message = "New password confirmation does not match.";
    return;
  }
  const token = localStorage.getItem("accessToken") || "";
  try {
    await authApi.changePassword(
      {
        currentPassword: state.currentPassword,
        newPassword: state.newPassword,
      },
      token,
    );
    state.message = "Password changed successfully.";
  } catch (err) {
    state.message =
      err instanceof Error ? err.message : "Unable to change password.";
  }
}

export function buildChangePasswordView(
  state: ChangePasswordState,
): ChangePasswordView {
  return {
    formTestId: "change-password-form",
    currentInputTestId: "change-password-form-current-input",
    newInputTestId: "change-password-form-new-input",
    confirmInputTestId: "change-password-form-confirm-input",
    submitButtonTestId: "change-password-form-submit-button",
    messageTestId: "change-password-form-message",
    message: state.message,
  };
}
