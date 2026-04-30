import { Injectable, BadRequestException, Inject } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { StorageService } from '../common/services/storage.service';
import { startOfDay, endOfDay } from 'date-fns'; // We need date-fns

@Injectable()
export class AttendanceService {
  constructor(
    @Inject(PrismaService) private prisma: PrismaService,
    @Inject(StorageService) private storageService: StorageService,
  ) {
    console.log('AttendanceService initialized. Prisma:', !!this.prisma, 'Storage:', !!this.storageService);
  }

  async getStatus(userId: string) {
    console.log('AttendanceService.getStatus called for user:', userId, 'prisma:', !!this.prisma);
    try {
      const today = new Date();
      // Get the most recent session for today
      const session = await this.prisma.attendanceSession.findFirst({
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
        }
      });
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

  async checkIn(userId: string, latitude: number, longitude: number, photo: Express.Multer.File) {
    // Validate session integrity: user must not have an OPEN session
    const openSession = await this.prisma.attendanceSession.findFirst({
      where: {
        userId,
        status: 'OPEN',
      },
    });

    if (openSession) {
      throw new BadRequestException('Bạn đang có một phiên làm việc chưa kết thúc. Vui lòng Check-out trước.');
    }

    // NFR Pattern: Fallback. Upload photo to S3, but if it fails, photoUrl becomes null
    const photoUrl = await this.storageService.uploadPhoto(photo, userId, 'checkin');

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
      const today = new Date();
      const session = await prisma.attendanceSession.create({
        data: {
          userId,
          checkInRecordId: checkInRecord.id,
          date: today,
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

  async checkOut(userId: string, latitude: number, longitude: number, photo: Express.Multer.File) {
    // Validate session integrity: user MUST have an OPEN session
    const openSession = await this.prisma.attendanceSession.findFirst({
      where: {
        userId,
        status: 'OPEN',
      },
    });

    if (!openSession) {
      throw new BadRequestException('Bạn chưa Check-in hoặc đã kết thúc ca làm việc.');
    }

    const photoUrl = await this.storageService.uploadPhoto(photo, userId, 'checkout');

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
}
