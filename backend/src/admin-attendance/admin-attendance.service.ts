import {
  Injectable,
  BadRequestException,
  NotFoundException,
  Inject,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { startOfDay, endOfDay } from 'date-fns';
import type { AdminGetAttendanceQueryDto } from './dto/admin-get-attendance-query.dto';
import type { AdminUpdateAttendanceDto } from './dto/admin-update-attendance.dto';
import { AUDIT_PORT, type AuditPort } from './ports/audit.port';

/** Format a Date to YYYY-MM-DD in UTC+7 (Vietnam timezone) */
function toVNDateString(date: Date): string {
  const vn = new Date(date.getTime() + 7 * 60 * 60 * 1000);
  return vn.toISOString().slice(0, 10);
}

@Injectable()
export class AdminAttendanceService {
  constructor(
    @Inject(PrismaService) private readonly prisma: PrismaService,
    @Inject(AUDIT_PORT) private readonly auditPort: AuditPort,
  ) {}

  async getList(query: AdminGetAttendanceQueryDto) {
    const { employeeId, startDate, endDate } = query;
    const page = Number(query.page ?? 1);
    const limit = Number(query.limit ?? 20);

    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
      throw new BadRequestException({
        code: 'INVALID_DATE_RANGE',
        message: 'startDate phải trước hoặc bằng endDate.',
      });
    }

    const where: Record<string, unknown> = {};

    if (employeeId) {
      where['userId'] = employeeId;
    }

    if (startDate || endDate) {
      where['date'] = {
        ...(startDate ? { gte: startOfDay(new Date(startDate)) } : {}),
        ...(endDate ? { lte: endOfDay(new Date(endDate)) } : {}),
      };
    }

    const skip = (page - 1) * limit;

    const [sessions, total] = await Promise.all([
      this.prisma.attendanceSession.findMany({
        where,
        orderBy: { date: 'desc' },
        skip,
        take: limit,
        include: {
          user: {
            select: {
              id: true,
              username: true,
              full_name: true,
              employee_id: true,
            },
          },
          checkInRecord: true,
          checkOutRecord: true,
        },
      }),
      this.prisma.attendanceSession.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    return {
      data: sessions.map((s) => ({
        sessionId: s.id,
        date: toVNDateString(s.date),
        status: s.status,
        employee: {
          id: s.user.id,
          username: s.user.username,
          fullName: s.user.full_name,
          employeeId: s.user.employee_id,
        },
        checkIn: s.checkInRecord
          ? {
              recordId: s.checkInRecord.id,
              timestamp: s.checkInRecord.timestamp.toISOString(),
              latitude: s.checkInRecord.latitude,
              longitude: s.checkInRecord.longitude,
              photoUrl: s.checkInRecord.photoUrl,
            }
          : null,
        checkOut: s.checkOutRecord
          ? {
              recordId: s.checkOutRecord.id,
              timestamp: s.checkOutRecord.timestamp.toISOString(),
              latitude: s.checkOutRecord.latitude,
              longitude: s.checkOutRecord.longitude,
              photoUrl: s.checkOutRecord.photoUrl,
            }
          : null,
      })),
      total,
      page,
      limit,
      totalPages,
    };
  }

  async updateTimestamps(
    sessionId: string,
    dto: AdminUpdateAttendanceDto,
    adminId: string,
  ) {
    const { checkinTime, checkoutTime } = dto;

    if (!checkinTime && !checkoutTime) {
      throw new BadRequestException({
        code: 'NO_CHANGE_PROVIDED',
        message:
          'Phải cung cấp ít nhất một trong checkinTime hoặc checkoutTime.',
      });
    }

    const session = await this.prisma.attendanceSession.findUnique({
      where: { id: sessionId },
      include: {
        checkInRecord: true,
        checkOutRecord: true,
      },
    });

    if (!session) {
      throw new NotFoundException({
        code: 'SESSION_NOT_FOUND',
        message: `Phiên chấm công ${sessionId} không tồn tại.`,
      });
    }

    // Determine effective checkin and checkout times for validation
    const effectiveCheckin = checkinTime
      ? new Date(checkinTime)
      : session.checkInRecord?.timestamp;

    const effectiveCheckout = checkoutTime
      ? new Date(checkoutTime)
      : session.checkOutRecord?.timestamp;

    if (
      effectiveCheckin &&
      effectiveCheckout &&
      effectiveCheckin >= effectiveCheckout
    ) {
      throw new BadRequestException({
        code: 'INVALID_RANGE',
        message: 'Giờ check-in phải trước giờ check-out.',
      });
    }

    const changes: Record<string, { from: string; to: string }> = {};

    await this.prisma.$transaction(async (tx) => {
      // 1. Update Check-in
      if (checkinTime && session.checkInRecord) {
        changes['checkinTime'] = {
          from: session.checkInRecord.timestamp.toISOString(),
          to: checkinTime,
        };
        await tx.attendanceRecord.update({
          where: { id: session.checkInRecord.id },
          data: { timestamp: new Date(checkinTime) },
        });
      }

      // 2. Update or Create Check-out
      if (checkoutTime) {
        if (session.checkOutRecord) {
          // Update existing checkout record
          changes['checkoutTime'] = {
            from: session.checkOutRecord.timestamp.toISOString(),
            to: checkoutTime,
          };
          await tx.attendanceRecord.update({
            where: { id: session.checkOutRecord.id },
            data: { timestamp: new Date(checkoutTime) },
          });
        } else {
          // Create new checkout record for OPEN session
          const newRecord = await tx.attendanceRecord.create({
            data: {
              userId: session.userId,
              sessionId: session.id,
              type: 'CHECK_OUT',
              timestamp: new Date(checkoutTime),
              latitude: session.checkInRecord?.latitude || 0,
              longitude: session.checkInRecord?.longitude || 0,
              status: 'VALID',
            },
          });

          // Update session to link the new record and close it
          await tx.attendanceSession.update({
            where: { id: session.id },
            data: {
              checkOutRecordId: newRecord.id,
              status: 'COMPLETED',
            },
          });

          changes['checkoutTime'] = {
            from: 'N/A (Closed by admin)',
            to: checkoutTime,
          };
        }
      }
    });

    await this.auditPort.log({
      adminId,
      sessionId,
      changes,
      timestamp: new Date().toISOString(),
    });

    return {
      sessionId,
      message: 'Cập nhật thành công.',
      updatedAt: new Date().toISOString(),
    };
  }
}
