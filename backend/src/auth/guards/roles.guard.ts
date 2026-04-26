import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Inject,
  Injectable,
} from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { REQUIRED_ROLES_KEY } from "../decorators/roles.decorator";
import type { Role } from "../dto/auth.dto";
import type { AuthenticatedRequest } from "./access-token.guard";

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(@Inject(Reflector) private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<Role[]>(
      REQUIRED_ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    const req = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const role = req.authUser?.role;
    if (!role || !requiredRoles.includes(role)) {
      throw new ForbiddenException({
        code: "FORBIDDEN",
        message: "Insufficient role permissions",
      });
    }

    return true;
  }
}
