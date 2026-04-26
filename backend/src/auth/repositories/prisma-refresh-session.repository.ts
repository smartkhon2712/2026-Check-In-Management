import type {
  RefreshSessionRecord,
  RefreshSessionRepository,
} from "./refresh-session.repository";
import type { PrismaService } from "../../prisma/prisma.service";

export class PrismaRefreshSessionRepository implements RefreshSessionRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createSession(record: RefreshSessionRecord): Promise<void> {
    await this.prisma.refreshSession.create({
      data: {
        id: record.tokenId,
        userId: record.userId,
        expiresAt: new Date(record.expiresAtIso),
        revoked: record.revoked,
      },
    });
  }

  async revokeSession(tokenId: string): Promise<void> {
    await this.prisma.refreshSession.update({
      where: { id: tokenId },
      data: { revoked: true },
    }).catch(() => {
      // Ignore if not found
    });
  }

  async rotateSession(
    oldTokenId: string,
    nextRecord: RefreshSessionRecord,
  ): Promise<void> {
    await this.prisma.$transaction([
      this.prisma.refreshSession.update({
        where: { id: oldTokenId },
        data: { revoked: true },
      }),
      this.prisma.refreshSession.create({
        data: {
          id: nextRecord.tokenId,
          userId: nextRecord.userId,
          expiresAt: new Date(nextRecord.expiresAtIso),
          revoked: nextRecord.revoked,
        },
      }),
    ]).catch(() => {
        // Just create new if old fails to update (e.g. not found)
        return this.createSession(nextRecord);
    });
  }

  async validateActiveSession(
    tokenId: string,
  ): Promise<RefreshSessionRecord | null> {
    const session = await this.prisma.refreshSession.findUnique({
      where: { id: tokenId },
    });

    if (!session || session.revoked) {
      return null;
    }

    if (session.expiresAt.getTime() <= Date.now()) {
      return null;
    }

    return {
      tokenId: session.id,
      userId: session.userId,
      expiresAtIso: session.expiresAt.toISOString(),
      revoked: session.revoked,
    };
  }
}
