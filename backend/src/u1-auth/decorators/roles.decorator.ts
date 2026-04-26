import { SetMetadata } from "@nestjs/common";
import type { Role } from "../dto/auth.dto";

export const REQUIRED_ROLES_KEY = "required_roles";

export const RequireRoles = (...roles: Role[]) =>
  SetMetadata(REQUIRED_ROLES_KEY, roles);
