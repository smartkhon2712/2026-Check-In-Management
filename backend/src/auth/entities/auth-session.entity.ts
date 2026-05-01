import type { Role } from "../dto/auth.dto";

export interface AuthSession {
  userId: string;
  refreshTokenId: string;
  issuedAtIso: string;
  accessTokenExpiryIso: string;
  refreshTokenExpiryIso: string;
  role: Role;
}

export interface UserAuthView {
  id: string;
  username: string;
  fullName: string;
  phone: string;
  passwordHash: string;
  role: Role;
}
