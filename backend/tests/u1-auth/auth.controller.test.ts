import assert from "assert";
import { HttpException } from "@nestjs/common";
import { AuthController } from "../../src/u1-auth/controllers/auth.controller";
import { AuthService } from "../../src/u1-auth/services/auth.service";
import { InMemoryUserLookupRepository } from "../../src/u1-auth/repositories/user-lookup.repository";
import { InMemoryRefreshSessionRepository } from "../../src/u1-auth/repositories/refresh-session.repository";
import { PasswordService } from "../../src/u1-auth/services/password.service";
import type { Request } from "express";

function mockReq(ip = "127.0.0.1"): Request {
  return { ip, headers: {} } as unknown as Request;
}

(async () => {
  const password = new PasswordService();
  const users = new InMemoryUserLookupRepository([
    {
      id: "u1",
      username: "employee1",
      phone: "0900000000",
      passwordHash: password.hashPassword("Password123"),
      role: "employee",
    },
  ]);
  const authService = new AuthService(
    users,
    new InMemoryRefreshSessionRepository(),
  );
  const controller = new AuthController(authService);

  // Happy path — controller returns token pair directly
  const result = await controller.login(mockReq(), {
    loginId: "employee1",
    password: "Password123",
  });
  assert.ok(result?.accessToken, "should return accessToken");
  assert.ok(result?.refreshToken, "should return refreshToken");

  // Bad credentials — controller throws HttpException 401
  try {
    await controller.login(mockReq(), {
      loginId: "employee1",
      password: "bad",
    });
    assert.fail("should have thrown");
  } catch (err) {
    assert.ok(err instanceof HttpException, "should throw HttpException");
    assert.equal((err as HttpException).getStatus(), 401);
    const body = (err as HttpException).getResponse() as Record<string, string>;
    assert.equal(body.message, "Invalid login credentials");
  }

  // Missing body — controller should return 400 instead of INTERNAL_ERROR
  try {
    await controller.login(mockReq(), undefined as unknown as never);
    assert.fail("should have thrown");
  } catch (err) {
    assert.ok(err instanceof HttpException, "should throw HttpException");
    assert.equal((err as HttpException).getStatus(), 400);
    const body = (err as HttpException).getResponse() as Record<string, string>;
    assert.equal(body.code, "VALIDATION_ERROR");
  }
})();
