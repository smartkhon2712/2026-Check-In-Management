import { Module } from "@nestjs/common";
import { AuthController } from "./controllers/auth.controller";
import { AuthService } from "./services/auth.service";
import { TokenService } from "./services/token.service";
import { PasswordService } from "./services/password.service";
import { InMemoryUserLookupRepository } from "./repositories/user-lookup.repository";
import { InMemoryRefreshSessionRepository } from "./repositories/refresh-session.repository";
import { AccessTokenGuard } from "./guards/access-token.guard";
import { RolesGuard } from "./guards/roles.guard";
import { buildSeedUsers } from "./utils/seed-users";

@Module({
  controllers: [AuthController],
  providers: [
    {
      provide: "UserLookupRepository",
      useFactory: (pw: PasswordService) =>
        new InMemoryUserLookupRepository(buildSeedUsers(pw)),
      inject: [PasswordService],
    },
    {
      provide: "RefreshSessionRepository",
      useFactory: () => new InMemoryRefreshSessionRepository(),
    },
    {
      provide: TokenService,
      useFactory: () => new TokenService(),
    },
    {
      provide: PasswordService,
      useFactory: () => new PasswordService(),
    },
    {
      provide: AuthService,
      useFactory: (
        users: InMemoryUserLookupRepository,
        sessions: InMemoryRefreshSessionRepository,
        pw: PasswordService,
        token: TokenService,
      ) => new AuthService(users, sessions, pw, token),
      inject: [
        "UserLookupRepository",
        "RefreshSessionRepository",
        PasswordService,
        TokenService,
      ],
    },
    AccessTokenGuard,
    RolesGuard,
  ],
  exports: [AccessTokenGuard, RolesGuard, TokenService],
})
export class AuthModule {}
