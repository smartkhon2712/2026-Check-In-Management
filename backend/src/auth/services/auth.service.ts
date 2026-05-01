import type {
  AuthenticatedUserContext,
  ChangePasswordRequestDto,
  LoginRequestDto,
  LogoutRequestDto,
  OperationResultDto,
  RefreshTokenRequestDto,
  TokenPairResponseDto,
} from "../dto/auth.dto";
import type { UserLookupRepository } from "../repositories/user-lookup.repository";
import type { RefreshSessionRepository } from "../repositories/refresh-session.repository";
import { PasswordService } from "./password.service";
import { TokenService } from "./token.service";
import { AuthenticationError, ValidationError } from "../utils/errors";

export class AuthService {
  constructor(
    private readonly users: UserLookupRepository,
    private readonly refreshSessions: RefreshSessionRepository,
    private readonly passwordService: PasswordService,
    private readonly tokenService: TokenService,
  ) {}

  async login(
    input: LoginRequestDto | undefined,
  ): Promise<TokenPairResponseDto> {
    if (!input?.loginId?.trim() || !input?.password?.trim()) {
      throw new ValidationError("loginId and password are required.");
    }

    const user = await this.users.findByLoginId(input.loginId);
    if (
      !user ||
      !(await this.passwordService.verifyPassword(input.password, user.passwordHash))
    ) {
      throw new AuthenticationError();
    }

    const pair = await this.tokenService.createTokenPair(user.id, user.username, user.fullName, user.role);
    await this.refreshSessions.createSession({
      userId: user.id,
      tokenId: pair.refreshTokenId,
      expiresAtIso: this.tokenService.getRefreshExpiryIso(),
      revoked: false,
    });

    return {
      accessToken: pair.accessToken,
      refreshToken: pair.refreshToken,
      expiresInSeconds: pair.expiresInSeconds,
      role: pair.role,
    };
  }

  async changePassword(
    user: AuthenticatedUserContext,
    input: ChangePasswordRequestDto,
  ): Promise<OperationResultDto> {
    if (!input.currentPassword || !input.newPassword) {
      throw new ValidationError(
        "currentPassword and newPassword are required.",
      );
    }

    const found = await this.users.findByUserId(user.userId);
    if (!found) {
      throw new AuthenticationError("User not found.");
    }
    if (
      !(await this.passwordService.verifyPassword(
        input.currentPassword,
        found.passwordHash,
      ))
    ) {
      throw new AuthenticationError("Current password is invalid.");
    }

    this.passwordService.validatePolicy(
      input.newPassword,
      input.currentPassword,
    );
    const nextHash = await this.passwordService.hashPassword(input.newPassword);
    await this.users.updatePasswordHash(found.id, nextHash);

    return { success: true, message: "Password updated." };
  }

  async refreshToken(
    input: RefreshTokenRequestDto | undefined,
  ): Promise<TokenPairResponseDto> {
    if (!input?.refreshToken?.trim()) {
      throw new ValidationError("refreshToken is required.");
    }

    const payload = await this.tokenService.parseRefreshToken(input.refreshToken);
    if (!payload) {
      throw new AuthenticationError("Refresh token is invalid.");
    }

    const active = await this.refreshSessions.validateActiveSession(
      payload.tokenId,
    );
    if (!active) {
      throw new AuthenticationError("Refresh token is expired or revoked.");
    }

    const next = await this.tokenService.createTokenPair(
      payload.userId,
      payload.username,
      payload.fullName,
      payload.role,
    );
    await this.refreshSessions.rotateSession(payload.tokenId, {
      userId: payload.userId,
      tokenId: next.refreshTokenId,
      expiresAtIso: this.tokenService.getRefreshExpiryIso(),
      revoked: false,
    });

    return {
      accessToken: next.accessToken,
      refreshToken: next.refreshToken,
      expiresInSeconds: next.expiresInSeconds,
      role: next.role,
    };
  }

  async logout(
    input: LogoutRequestDto | undefined,
  ): Promise<OperationResultDto> {
    const payload = await this.tokenService.parseRefreshToken(
      input?.refreshToken ?? "",
    );
    if (payload) {
      await this.refreshSessions.revokeSession(payload.tokenId);
    }
    return { success: true, message: "Logged out." };
  }
}
