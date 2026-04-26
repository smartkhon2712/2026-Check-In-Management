export type Role = "admin" | "employee";

export interface LoginRequestDto {
  loginId: string;
  password: string;
}

export interface ChangePasswordRequestDto {
  currentPassword: string;
  newPassword: string;
}

export interface RefreshTokenRequestDto {
  refreshToken: string;
}

export interface LogoutRequestDto {
  refreshToken: string;
}

export interface TokenPairResponseDto {
  accessToken: string;
  refreshToken: string;
  expiresInSeconds: number;
  role: Role;
}

export interface OperationResultDto {
  success: boolean;
  message: string;
}

export interface AuthenticatedUserContext {
  userId: string;
  role: Role;
}

export interface ValidationErrorDto {
  code: "VALIDATION_ERROR";
  message: string;
}

export interface AuthErrorDto {
  code: "AUTH_FAILED";
  message: string;
}
