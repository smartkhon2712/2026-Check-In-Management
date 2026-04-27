import { Exclude } from 'class-transformer';
import { User } from '@prisma/client';

export class UserEntity implements User {
  id: string;
  username: string;
  phone: string;
  full_name: string | null;
  employee_id: string | null;
  role: string;
  deletedAt: Date | null;

  @Exclude()
  passwordHash: string;

  constructor(partial: Partial<UserEntity>) {
    Object.assign(this, partial);
  }
}
