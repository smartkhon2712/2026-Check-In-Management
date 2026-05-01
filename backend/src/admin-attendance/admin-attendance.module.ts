import { Module } from '@nestjs/common';
import { AdminAttendanceController } from './admin-attendance.controller';
import { AdminAttendanceService } from './admin-attendance.service';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';
import { NullAuditAdapter } from './adapters/null-audit.adapter';
import { AUDIT_PORT } from './ports/audit.port';

@Module({
  imports: [PrismaModule, AuthModule],
  controllers: [AdminAttendanceController],
  providers: [
    AdminAttendanceService,
    {
      provide: AUDIT_PORT,
      useClass: NullAuditAdapter,
    },
  ],
})
export class AdminAttendanceModule {}
