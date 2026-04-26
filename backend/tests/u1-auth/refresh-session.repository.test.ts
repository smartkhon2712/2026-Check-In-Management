import assert from "assert";
import { InMemoryRefreshSessionRepository } from "../../src/u1-auth/repositories/refresh-session.repository";

(async () => {
  const repo = new InMemoryRefreshSessionRepository();
  const now = Date.now();

  await repo.createSession({
    userId: "u1",
    tokenId: "t1",
    expiresAtIso: new Date(now + 1000 * 60).toISOString(),
    revoked: false,
  });

  const active = await repo.validateActiveSession("t1");
  assert.ok(active);

  await repo.rotateSession("t1", {
    userId: "u1",
    tokenId: "t2",
    expiresAtIso: new Date(now + 1000 * 60).toISOString(),
    revoked: false,
  });

  const oldToken = await repo.validateActiveSession("t1");
  const newToken = await repo.validateActiveSession("t2");
  assert.equal(oldToken, null);
  assert.ok(newToken);
})();
