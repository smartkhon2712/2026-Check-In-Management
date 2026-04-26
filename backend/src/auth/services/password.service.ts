import * as bcrypt from "bcrypt";

export class PasswordService {
  private readonly saltRounds = 10;

  async hashPassword(plainText: string): Promise<string> {
    return bcrypt.hash(plainText, this.saltRounds);
  }

  async verifyPassword(plainText: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plainText, hash);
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
