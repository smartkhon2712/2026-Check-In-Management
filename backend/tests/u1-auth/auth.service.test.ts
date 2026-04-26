import assert from "assert";
import { AuthService } from "../../src/u1-auth/services/auth.service";
import { InMemoryUserLookupRepository } from "../../src/u1-auth/repositories/user-lookup.repository";
import { InMemoryRefreshSessionRepository } from "../../src/u1-auth/repositories/refresh-session.repository";
import { PasswordService } from "../../src/u1-auth/services/password.service";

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
  const sessions = new InMemoryRefreshSessionRepository();
  const auth = new AuthService(users, sessions);

  const loginOk = await auth.login({
    loginId: "employee1",
    password: "Password123",
  });
  assert.ok(loginOk.accessToken);
  assert.ok(loginOk.refreshToken);

  let invalidFailed = false;
  try {
    await auth.login({ loginId: "employee1", password: "wrong" });
  } catch {
    invalidFailed = true;
  }
  assert.equal(invalidFailed, true);

  let missingBodyFailed = false;
  try {
    await auth.login(undefined as unknown as never);
  } catch {
    missingBodyFailed = true;
  }
  assert.equal(missingBodyFailed, true);

  const changed = await auth.changePassword(
    { userId: "u1", role: "employee" },
    { currentPassword: "Password123", newPassword: "Password456" },
  );
  assert.equal(changed.success, true);

  const refreshed = await auth.refreshToken({
    refreshToken: loginOk.refreshToken,
  });
  assert.ok(refreshed.accessToken);

  const logout = await auth.logout({ refreshToken: refreshed.refreshToken });
  assert.equal(logout.success, true);
})();
