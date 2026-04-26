export interface RefreshSessionRecord {
  userId: string;
  tokenId: string;
  expiresAtIso: string;
  revoked: boolean;
}

export interface RefreshSessionRepository {
  createSession(record: RefreshSessionRecord): Promise<void>;
  revokeSession(tokenId: string): Promise<void>;
  rotateSession(
    oldTokenId: string,
    nextRecord: RefreshSessionRecord,
  ): Promise<void>;
  validateActiveSession(tokenId: string): Promise<RefreshSessionRecord | null>;
}

export class InMemoryRefreshSessionRepository implements RefreshSessionRepository {
  private readonly sessions = new Map<string, RefreshSessionRecord>();

  async createSession(record: RefreshSessionRecord): Promise<void> {
    this.sessions.set(record.tokenId, record);
  }

  async revokeSession(tokenId: string): Promise<void> {
    const existing = this.sessions.get(tokenId);
    if (!existing) {
      return;
    }
    this.sessions.set(tokenId, { ...existing, revoked: true });
  }

  async rotateSession(
    oldTokenId: string,
    nextRecord: RefreshSessionRecord,
  ): Promise<void> {
    await this.revokeSession(oldTokenId);
    await this.createSession(nextRecord);
  }

  async validateActiveSession(
    tokenId: string,
  ): Promise<RefreshSessionRecord | null> {
    const existing = this.sessions.get(tokenId);
    if (!existing || existing.revoked) {
      return null;
    }
    if (new Date(existing.expiresAtIso).getTime() <= Date.now()) {
      return null;
    }
    return existing;
  }
}
