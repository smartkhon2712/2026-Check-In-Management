import { PartialType, OmitType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';

// Update shouldn't allow changing password directly (use ResetPassword) or username (usually)
export class UpdateUserDto extends PartialType(OmitType(CreateUserDto, ['password', 'username'] as const)) {}
