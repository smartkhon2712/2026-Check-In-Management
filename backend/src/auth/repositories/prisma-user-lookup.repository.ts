import type { UserAuthView } from "../entities/auth-session.entity";
import type { UserLookupRepository } from "./user-lookup.repository";
import type { PrismaService } from "../../prisma/prisma.service";

export class PrismaUserLookupRepository implements UserLookupRepository {
  constructor(private readonly prisma: PrismaService) {}

  async findByLoginId(loginId: string): Promise<UserAuthView | null> {
    const normalized = loginId.trim();
    const user = await this.prisma.user.findFirst({
      where: {
        OR: [
          { username: normalized },
          { phone: normalized },
          { id: normalized }
        ]
      }
    });

    if (!user) return null;

    return {
      id: user.id,
      username: user.username,
      fullName: user.full_name || user.username,
      phone: user.phone,
      passwordHash: user.passwordHash,
      role: user.role as UserAuthView["role"],
    };
  }

  async findByUserId(userId: string): Promise<UserAuthView | null> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) return null;

    return {
      id: user.id,
      username: user.username,
      fullName: user.full_name || user.username,
      phone: user.phone,
      passwordHash: user.passwordHash,
      role: user.role as UserAuthView["role"],
    };
  }

  async updatePasswordHash(
    userId: string,
    passwordHash: string,
  ): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: { passwordHash },
    });
  }
}
