import { createHash } from "crypto";

export class PasswordService {
  hashPassword(plainText: string): string {
    return createHash("sha256").update(plainText).digest("hex");
  }

  verifyPassword(plainText: string, hash: string): boolean {
    return this.hashPassword(plainText) === hash;
  }

  validatePolicy(newPassword: string, currentPassword: string): void {
    if (newPassword.length < 8) {
      throw new Error("New password must be at least 8 characters.");
    }
    if (newPassword === currentPassword) {
      throw new Error("New password must be different from current password.");
    }
  }
}
