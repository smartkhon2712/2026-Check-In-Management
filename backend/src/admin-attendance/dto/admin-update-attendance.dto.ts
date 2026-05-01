import { IsOptional, IsISO8601 } from 'class-validator';

export class AdminUpdateAttendanceDto {
  @IsOptional()
  @IsISO8601()
  checkinTime?: string;

  @IsOptional()
  @IsISO8601()
  checkoutTime?: string;
}
