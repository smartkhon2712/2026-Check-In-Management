import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Inject,
  UnauthorizedException,
} from "@nestjs/common";
import type { Request } from "express";
import { TokenService } from "../services/token.service";
import type { AuthenticatedUserContext } from "../dto/auth.dto";

export interface AuthenticatedRequest extends Request {
  authUser?: AuthenticatedUserContext;
}

@Injectable()
export class AccessTokenGuard implements CanActivate {
  constructor(
    @Inject(TokenService) private readonly tokenService: TokenService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest<AuthenticatedRequest>();
    console.log('AccessTokenGuard called. URL:', req.url, 'Headers:', JSON.stringify(req.headers));
    const authHeader = (req.headers.authorization as string) ?? "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
    const payload = await this.tokenService.parseAccessToken(token);

    if (!payload) {
      throw new UnauthorizedException({
        code: "AUTH_FAILED",
        message: "Invalid access token",
      });
    }

    req.authUser = {
      userId: payload.userId,
      role: payload.role,
    };

    return true;
  }
}
