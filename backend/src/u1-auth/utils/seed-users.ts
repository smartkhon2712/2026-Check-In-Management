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

export function buildSeedUsers(
  passwordService: PasswordService,
): UserAuthView[] {
  const adminSeed = normalizeSeedUser({
    id: process.env.AUTH_SEED_ADMIN_ID ?? "user-001",
    username: process.env.AUTH_SEED_ADMIN_USERNAME ?? "admin",
    phone: process.env.AUTH_SEED_ADMIN_PHONE ?? "0900000001",
    password: process.env.AUTH_SEED_ADMIN_PASSWORD ?? "Admin@123",
    role: "admin",
  });

  const employeeSeed = normalizeSeedUser({
    id: process.env.AUTH_SEED_EMPLOYEE_ID ?? "user-002",
    username: process.env.AUTH_SEED_EMPLOYEE_USERNAME ?? "employee1",
    phone: process.env.AUTH_SEED_EMPLOYEE_PHONE ?? "0900000002",
    password: process.env.AUTH_SEED_EMPLOYEE_PASSWORD ?? "Employee@123",
    role: "employee",
  });

  return [adminSeed, employeeSeed].map((seed) => ({
    id: seed.id,
    username: seed.username,
    phone: seed.phone,
    passwordHash: passwordService.hashPassword(seed.password),
    role: seed.role,
  }));
}
