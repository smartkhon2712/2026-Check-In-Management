import type { UserAuthView } from "../entities/auth-session.entity";
import { PasswordService } from "../services/password.service";

interface SeedUserInput {
  id: string;
  username: string;
  phone: string;
  password: string;
  role: UserAuthView["role"];
}

function normalizeSeedUser(input: SeedUserInput): SeedUserInput {
  return {
    ...input,
    id: input.id.trim(),
    username: input.username.trim(),
    phone: input.phone.trim(),
    password: input.password.trim(),
  };
}

export async function buildSeedUsers(
  passwordService: PasswordService,
): Promise<UserAuthView[]> {
  const adminSeed = normalizeSeedUser({
    id: "user-001",
    username: "admin",
    phone: "0900000001",
    password: "Admin@123",
    role: "admin",
  });

  const employeeSeed = normalizeSeedUser({
    id: "user-002",
    username: "employee1",
    phone: "0900000002",
    password: "Employee@123",
    role: "employee",
  });

  const seeds = [adminSeed, employeeSeed];
  const results: UserAuthView[] = [];

  for (const seed of seeds) {
    results.push({
      id: seed.id,
      username: seed.username,
      phone: seed.phone,
      passwordHash: await passwordService.hashPassword(seed.password),
      role: seed.role,
    });
  }

  return results;
}
