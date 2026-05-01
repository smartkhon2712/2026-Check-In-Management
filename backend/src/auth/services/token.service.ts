import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { randomUUID } from "crypto";
import type { Role, TokenPairResponseDto } from "../dto/auth.dto";

export interface RefreshTokenPayload {
  tokenId: string;
  userId: string;
  username: string;
  fullName: string;
  role: Role;
}

export interface AccessTokenPayload {
  userId: string;
  username: string;
  fullName: string;
  role: Role;
}

@Injectable()
export class TokenService {
  private readonly accessTtlSeconds = 900;
  private readonly refreshTtlSeconds = 60 * 60 * 24 * 7;
  private readonly accessSecret = process.env.JWT_ACCESS_SECRET || 'super-secret-access-key-123';
  private readonly refreshSecret = process.env.JWT_REFRESH_SECRET || 'super-secret-refresh-key-456';

  constructor(private readonly jwtService: JwtService) {}

  async createTokenPair(
    userId: string,
    username: string,
    fullName: string,
    role: Role,
  ): Promise<TokenPairResponseDto & { refreshTokenId: string }> {
    const refreshTokenId = randomUUID();

    const accessTokenPayload: AccessTokenPayload = { userId, username, fullName, role };
    const refreshTokenPayload: RefreshTokenPayload = { tokenId: refreshTokenId, userId, username, fullName, role };

    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(accessTokenPayload, {
        secret: this.accessSecret,
        expiresIn: this.accessTtlSeconds,
      }),
      this.jwtService.signAsync(refreshTokenPayload, {
        secret: this.refreshSecret,
        expiresIn: this.refreshTtlSeconds,
      }),
    ]);

    return {
      accessToken,
      refreshToken,
      expiresInSeconds: this.accessTtlSeconds,
      role,
      refreshTokenId,
    };
  }

  async parseAccessToken(token: string): Promise<AccessTokenPayload | null> {
    try {
      const payload = await this.jwtService.verifyAsync<AccessTokenPayload>(token, {
        secret: this.accessSecret,
      });
      const role = this.parseRole(payload.role);
      if (!role) return null;
      return { userId: payload.userId, username: payload.username, fullName: payload.fullName, role };
    } catch (e) {
      return null;
    }
  }

  async parseRefreshToken(token: string): Promise<RefreshTokenPayload | null> {
    try {
      const payload = await this.jwtService.verifyAsync<RefreshTokenPayload>(token, {
        secret: this.refreshSecret,
      });
      const role = this.parseRole(payload.role);
      if (!role) return null;
      return { tokenId: payload.tokenId, userId: payload.userId, username: payload.username, fullName: payload.fullName, role };
    } catch (e) {
      return null;
    }
  }

  getRefreshExpiryIso(): string {
    return new Date(Date.now() + this.refreshTtlSeconds * 1000).toISOString();
  }

  private parseRole(value: string): Role | null {
    if (value === "admin" || value === "employee") {
      return value;
    }
    return null;
  }
}
