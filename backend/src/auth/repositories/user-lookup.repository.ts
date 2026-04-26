import type { UserAuthView } from "../entities/auth-session.entity";

export interface UserLookupRepository {
  findByLoginId(loginId: string): Promise<UserAuthView | null>;
  findByUserId(userId: string): Promise<UserAuthView | null>;
  updatePasswordHash(userId: string, passwordHash: string): Promise<void>;
}

export class InMemoryUserLookupRepository implements UserLookupRepository {
  private readonly users = new Map<string, UserAuthView>();

  constructor(seed: UserAuthView[] = []) {
    for (const user of seed) {
      this.users.set(user.id, user);
    }
  }

  async findByLoginId(loginId: string): Promise<UserAuthView | null> {
    const normalized = loginId.trim().toLowerCase();
    for (const user of this.users.values()) {
      if (
        user.id.toLowerCase() === normalized ||
        user.username.toLowerCase() === normalized ||
        user.phone === normalized
      ) {
        return user;
      }
    }
    return null;
  }

  async findByUserId(userId: string): Promise<UserAuthView | null> {
    const found = this.users.get(userId);
    return found ?? null;
  }

  async updatePasswordHash(
    userId: string,
    passwordHash: string,
  ): Promise<void> {
    const found = this.users.get(userId);
    if (!found) {
      return;
    }
    this.users.set(userId, { ...found, passwordHash });
  }
}
