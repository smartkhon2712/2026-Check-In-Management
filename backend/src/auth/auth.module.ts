import { Module, OnModuleInit, Inject } from '@nestjs/common';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { AuthController } from './controllers/auth.controller';
import { AuthService } from './services/auth.service';
import { TokenService } from './services/token.service';
import { PasswordService } from './services/password.service';
import { PrismaUserLookupRepository } from './repositories/prisma-user-lookup.repository';
import { PrismaRefreshSessionRepository } from './repositories/prisma-refresh-session.repository';
import { AccessTokenGuard } from './guards/access-token.guard';
import { RolesGuard } from './guards/roles.guard';
import { buildSeedUsers } from './utils/seed-users';
import { seedAttendanceApril2026 } from './utils/seed-attendance';
import { PrismaModule } from '../prisma/prisma.module';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  imports: [PrismaModule, JwtModule.register({})],
  controllers: [AuthController],
  providers: [
    {
      provide: 'UserLookupRepository',
      useFactory: (prisma: PrismaService) =>
        new PrismaUserLookupRepository(prisma),
      inject: [PrismaService],
    },
    {
      provide: 'RefreshSessionRepository',
      useFactory: (prisma: PrismaService) =>
        new PrismaRefreshSessionRepository(prisma),
      inject: [PrismaService],
    },
    {
      provide: TokenService,
      useFactory: (jwt: JwtService) => new TokenService(jwt),
      inject: [JwtService],
    },
    {
      provide: PasswordService,
      useFactory: () => new PasswordService(),
    },
    {
      provide: AuthService,
      useFactory: (
        users: PrismaUserLookupRepository,
        sessions: PrismaRefreshSessionRepository,
        pw: PasswordService,
        token: TokenService,
      ) => new AuthService(users, sessions, pw, token),
      inject: [
        'UserLookupRepository',
        'RefreshSessionRepository',
        PasswordService,
        TokenService,
      ],
    },
    AccessTokenGuard,
    RolesGuard,
  ],
  exports: [AccessTokenGuard, RolesGuard, TokenService],
})
export class AuthModule implements OnModuleInit {
  constructor(
    @Inject(PrismaService) private readonly prisma: PrismaService,
    @Inject(PasswordService) private readonly passwordService: PasswordService,
  ) {}

  async onModuleInit() {
    console.log('Seeding initial auth users...');
    const seeds = await buildSeedUsers(this.passwordService);
    for (const seed of seeds) {
      await this.prisma.user.upsert({
        where: { id: seed.id },
        update: {
          username: seed.username,
          phone: seed.phone,
          passwordHash: seed.passwordHash,
          role: seed.role,
        },
        create: {
          id: seed.id,
          username: seed.username,
          phone: seed.phone,
          passwordHash: seed.passwordHash,
          role: seed.role,
        },
      });
    }
    console.log('Seed completed.');

    // Seed April 2026 attendance demo data for employee1
    await seedAttendanceApril2026(this.prisma);
  }
}
