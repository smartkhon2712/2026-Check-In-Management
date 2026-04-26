import assert from "assert";
import type { ExecutionContext } from "@nestjs/common";
import { Reflector } from "@nestjs/core";
import { TokenService } from "../../src/u1-auth/services/token.service";
import { AccessTokenGuard } from "../../src/u1-auth/guards/access-token.guard";
import { RolesGuard } from "../../src/u1-auth/guards/roles.guard";
import { REQUIRED_ROLES_KEY } from "../../src/u1-auth/decorators/roles.decorator";

function createExecutionContext(
  req: Record<string, unknown>,
): ExecutionContext {
  return {
    switchToHttp: () => ({
      getRequest: () => req,
    }),
    getHandler: () => ({}),
    getClass: () => class {},
  } as unknown as ExecutionContext;
}

(async () => {
  const tokenService = new TokenService();
  const tokenPair = tokenService.createTokenPair("u-admin", "admin");

  const req = {
    headers: {
      authorization: `Bearer ${tokenPair.accessToken}`,
    },
  };

  const accessGuard = new AccessTokenGuard(tokenService);
  const guardResult = accessGuard.canActivate(createExecutionContext(req));
  assert.equal(guardResult, true);
  assert.equal(
    (req as { authUser?: { role?: string } }).authUser?.role,
    "admin",
  );

  const reflector = new Reflector();
  const rolesGuard = new RolesGuard(reflector);

  const handler = () => undefined;
  Reflect.defineMetadata(REQUIRED_ROLES_KEY, ["admin"], handler);

  const rolesContext = {
    switchToHttp: () => ({
      getRequest: () => req,
    }),
    getHandler: () => handler,
    getClass: () => class {},
  } as unknown as ExecutionContext;

  const roleResult = rolesGuard.canActivate(rolesContext);
  assert.equal(roleResult, true);
})();
