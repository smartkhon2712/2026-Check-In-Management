import { randomUUID } from "crypto";
import type { Role, TokenPairResponseDto } from "../dto/auth.dto";

export interface RefreshTokenPayload {
  tokenId: string;
  userId: string;
  role: Role;
}

export interface AccessTokenPayload {
  userId: string;
  role: Role;
}

export class TokenService {
  private readonly accessTtlSeconds = 900;
  private readonly refreshTtlSeconds = 60 * 60 * 24 * 7;

  createTokenPair(
    userId: string,
    role: Role,
  ): TokenPairResponseDto & { refreshTokenId: string } {
    const refreshTokenId = randomUUID();
    return {
      accessToken: `acc.${userId}.${role}.${Date.now()}`,
      refreshToken: `ref.${refreshTokenId}.${userId}.${role}`,
      expiresInSeconds: this.accessTtlSeconds,
      role,
      refreshTokenId,
    };
  }

  parseAccessToken(token: string): AccessTokenPayload | null {
    const parts = token.split(".");
    if (parts.length !== 4 || parts[0] !== "acc") {
      return null;
    }
    const role = this.parseRole(parts[2]);
    if (!role) {
      return null;
    }
    return {
      userId: parts[1],
      role,
    };
  }

  parseRefreshToken(token: string): RefreshTokenPayload | null {
    const parts = token.split(".");
    if (parts.length !== 4 || parts[0] !== "ref") {
      return null;
    }
    const role = this.parseRole(parts[3]);
    if (!role) {
      return null;
    }
    return {
      tokenId: parts[1],
      userId: parts[2],
      role,
    };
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
