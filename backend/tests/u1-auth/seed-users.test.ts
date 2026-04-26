import assert from "assert";
import { buildSeedUsers } from "../../src/u1-auth/utils/seed-users";
import { PasswordService } from "../../src/u1-auth/services/password.service";

(async () => {
  const password = new PasswordService();
  const seeds = buildSeedUsers(password);
  const admin = seeds.find((x) => x.role === "admin");

  assert.ok(admin, "should include a default admin seed account");
  assert.equal(admin?.username, "admin");
  assert.equal(admin?.phone, "0900000001");
  assert.equal(
    password.verifyPassword("Admin@123", admin?.passwordHash ?? ""),
    true,
  );
})();
