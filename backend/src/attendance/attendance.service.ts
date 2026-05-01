import { Injectable, BadRequestException, Inject } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { StorageService } from '../common/services/storage.service';
import { startOfDay, endOfDay } from 'date-fns'; // We need date-fns

/** Format a Date to YYYY-MM-DD in UTC+7 (Vietnam timezone) */
function toVNDateString(date: Date): string {
  const vn = new Date(date.getTime() + 7 * 60 * 60 * 1000);
  return vn.toISOString().slice(0, 10);
}

/** Get midnight UTC+7 of today as a Date object */
function todayVN(): Date {
  const now = new Date();
  const vn = new Date(now.getTime() + 7 * 60 * 60 * 1000);
  const dateStr = vn.toISOString().slice(0, 10); // YYYY-MM-DD
  return new Date(dateStr + 'T00:00:00+07:00');
}

@Injectable()
export class AttendanceService {
  constructor(
    @Inject(PrismaService) private prisma: PrismaService,
    @Inject(StorageService) private storageService: StorageService,
  ) {
    console.log(
      'AttendanceService initialized. Prisma:',
      !!this.prisma,
      'Storage:',
      !!this.storageService,
    );
  }

  async getStatus(userId: string) {
    console.log(
      'AttendanceService.getStatus called for user:',
      userId,
      'prisma:',
      !!this.prisma,
    );
    try {
      // 1. First, check if there is ANY open session (regardless of date)
      let session = await this.prisma.attendanceSession.findFirst({
        where: {
          userId,
          status: 'OPEN',
        },
        include: {
          checkInRecord: true,
          checkOutRecord: true,
        },
      });

      // 2. If no open session, look for the most recent session of today
      if (!session) {
        const today = new Date();
        session = await this.prisma.attendanceSession.findFirst({
          where: {
            userId,
            date: {
              gte: startOfDay(today),
              lte: endOfDay(today),
            },
          },
          orderBy: {
            date: 'desc',
          },
          include: {
            checkInRecord: true,
            checkOutRecord: true,
          },
        });
      }
      console.log('Prisma query success. Session found:', !!session);

      if (!session) {
        return { status: 'NO_SESSION' };
      }

      return {
        status: session.status,
        session,
      };
    } catch (error) {
      console.error('Error in AttendanceService.getStatus:', error);
      throw error;
    }
  }

  async checkIn(
    userId: string,
    latitude: number,
    longitude: number,
    photo: Express.Multer.File,
  ) {
    // Validate session integrity: user must not have an OPEN session
    const openSession = await this.prisma.attendanceSession.findFirst({
      where: {
        userId,
        status: 'OPEN',
      },
    });

    if (openSession) {
      throw new BadRequestException(
        'Bạn đang có một phiên làm việc chưa kết thúc. Vui lòng Check-out trước.',
      );
    }

    // NFR Pattern: Fallback. Upload photo to S3, but if it fails, photoUrl becomes null
    const photoUrl = await this.storageService.uploadPhoto(
      photo,
      userId,
      'checkin',
    );

    const result = await this.prisma.$transaction(async (prisma) => {
      // 1. Create record
      const checkInRecord = await prisma.attendanceRecord.create({
        data: {
          userId,
          type: 'CHECK_IN',
          latitude,
          longitude,
          photoUrl,
        },
      });

      // 2. Create session
      const session = await prisma.attendanceSession.create({
        data: {
          userId,
          checkInRecordId: checkInRecord.id,
          date: todayVN(),
          status: 'OPEN',
        },
      });

      // 3. Update record with sessionId
      await prisma.attendanceRecord.update({
        where: { id: checkInRecord.id },
        data: { sessionId: session.id },
      });

      return session;
    });

    return result;
  }

  async checkOut(
    userId: string,
    latitude: number,
    longitude: number,
    photo: Express.Multer.File,
  ) {
    // Validate session integrity: user MUST have an OPEN session
    const openSession = await this.prisma.attendanceSession.findFirst({
      where: {
        userId,
        status: 'OPEN',
      },
    });

    if (!openSession) {
      throw new BadRequestException(
        'Bạn chưa Check-in hoặc đã kết thúc ca làm việc.',
      );
    }

    const photoUrl = await this.storageService.uploadPhoto(
      photo,
      userId,
      'checkout',
    );

    const result = await this.prisma.$transaction(async (prisma) => {
      // 1. Create check-out record
      const checkOutRecord = await prisma.attendanceRecord.create({
        data: {
          userId,
          sessionId: openSession.id,
          type: 'CHECK_OUT',
          latitude,
          longitude,
          photoUrl,
        },
      });

      // 2. Update session
      const updatedSession = await prisma.attendanceSession.update({
        where: { id: openSession.id },
        data: {
          checkOutRecordId: checkOutRecord.id,
          status: 'COMPLETED',
        },
      });

      return updatedSession;
    });

    return result;
  }

  async getHistory(
    userId: string,
    startDate?: string,
    endDate?: string,
    page: number = 1,
    limit: number = 10,
  ) {
    // Coerce to integers to guard against string values from query params
    const pageNum = Math.max(1, Math.floor(Number(page)));
    const limitNum = Math.min(100, Math.max(1, Math.floor(Number(limit))));
    // Validate date range (BR-U4-06)
    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
      throw new BadRequestException(
        'Ngày bắt đầu (startDate) phải nhỏ hơn hoặc bằng ngày kết thúc (endDate).',
      );
    }

    // Build where conditions (BR-U4-02: data scoping by userId)
    const where: any = { userId };
    if (startDate || endDate) {
      where.date = {};
      if (startDate) {
        where.date.gte = new Date(startDate + 'T00:00:00+07:00');
      }
      if (endDate) {
        where.date.lte = new Date(endDate + 'T23:59:59+07:00');
      }
    }

    const skip = (pageNum - 1) * limitNum;

    // Run findMany and count in parallel (NFR: Offset Pagination Pattern)
    const [sessions, total] = await Promise.all([
      this.prisma.attendanceSession.findMany({
        where,
        orderBy: { date: 'desc' },
        skip,
        take: limitNum,
        include: {
          checkInRecord: true,
          checkOutRecord: true,
        },
      }),
      this.prisma.attendanceSession.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limitNum);

    // Map to DTO
    const data = sessions.map((session) => ({
      sessionId: session.id,
      date: toVNDateString(session.date),
      status: session.status,
      checkIn: session.checkInRecord
        ? {
            timestamp: session.checkInRecord.timestamp.toISOString(),
            latitude: session.checkInRecord.latitude,
            longitude: session.checkInRecord.longitude,
            photoUrl: session.checkInRecord.photoUrl,
          }
        : null,
      checkOut: session.checkOutRecord
        ? {
            timestamp: session.checkOutRecord.timestamp.toISOString(),
            latitude: session.checkOutRecord.latitude,
            longitude: session.checkOutRecord.longitude,
            photoUrl: session.checkOutRecord.photoUrl,
          }
        : null,
    }));

    return { data, total, page: pageNum, limit: limitNum, totalPages };
  }
}
