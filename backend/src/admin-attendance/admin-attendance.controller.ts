import {
  Controller,
  Get,
  Patch,
  Body,
  Param,
  Query,
  Req,
  UseGuards,
  Inject,
} from '@nestjs/common';
import { AdminAttendanceService } from './admin-attendance.service';
import { AdminGetAttendanceQueryDto } from './dto/admin-get-attendance-query.dto';
import { AdminUpdateAttendanceDto } from './dto/admin-update-attendance.dto';
import { AccessTokenGuard } from '../auth/guards/access-token.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { RequireRoles } from '../auth/decorators/roles.decorator';
import type { AuthenticatedRequest } from '../auth/guards/access-token.guard';

@Controller('admin/attendance')
@UseGuards(AccessTokenGuard, RolesGuard)
@RequireRoles('admin')
export class AdminAttendanceController {
  constructor(
    @Inject(AdminAttendanceService)
    private readonly adminAttendanceService: AdminAttendanceService,
  ) {}

  @Get()
  getList(@Query() query: AdminGetAttendanceQueryDto) {
    return this.adminAttendanceService.getList(query);
  }

  @Patch(':sessionId')
  updateTimestamps(
    @Param('sessionId') sessionId: string,
    @Body() dto: AdminUpdateAttendanceDto,
    @Req() req: AuthenticatedRequest,
  ) {
    const adminId = req.authUser!.userId;
    return this.adminAttendanceService.updateTimestamps(
      sessionId,
      dto,
      adminId,
    );
  }
}
