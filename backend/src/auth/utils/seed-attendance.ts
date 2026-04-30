import { randomUUID } from 'crypto';
import { PrismaService } from '../../prisma/prisma.service';

const EMPLOYEE_ID = 'user-002';
// Ho Chi Minh City approximate coordinates
const DEFAULT_LAT = 10.7769;
const DEFAULT_LNG = 106.7009;

function randomIntBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Build a UTC Date from Vietnam local time (UTC+7). */
function vnToUtc(
  year: number,
  month: number,
  day: number,
  vnHour: number,
  vnMinute: number,
  vnSecond: number,
): Date {
  return new Date(
    Date.UTC(year, month - 1, day, vnHour - 7, vnMinute, vnSecond),
  );
}

/**
 * Seeds full April 2026 attendance (30 days) for employee1 (user-002).
 * Each day: check-in 8:00–8:30 VN, check-out 17:15–17:45 VN.
 * Skips seeding if any session already exists for the employee.
 */
export async function seedAttendanceApril2026(
  prisma: PrismaService,
): Promise<void> {
  const exists = await prisma.attendanceSession.findFirst({
    where: { userId: EMPLOYEE_ID },
  });
  if (exists) {
    return; // already seeded
  }

  console.log('Seeding April 2026 attendance for employee1...');

  for (let day = 1; day <= 30; day++) {
    // Check-in: 08:00–08:30 VN time
    const checkInTime = vnToUtc(
      2026,
      4,
      day,
      8,
      randomIntBetween(0, 30),
      randomIntBetween(0, 59),
    );

    // Check-out: 17:15–17:45 VN time
    const checkOutTime = vnToUtc(
      2026,
      4,
      day,
      17,
      15 + randomIntBetween(0, 30),
      randomIntBetween(0, 59),
    );

    const checkInId = randomUUID();
    const checkOutId = randomUUID();
    const sessionId = randomUUID();

    // 1. Create check-in record
    await prisma.attendanceRecord.create({
      data: {
        id: checkInId,
        userId: EMPLOYEE_ID,
        type: 'CHECK_IN',
        timestamp: checkInTime,
        latitude: DEFAULT_LAT,
        longitude: DEFAULT_LNG,
        photoUrl: null,
        status: 'VALID',
      },
    });

    // 2. Create check-out record
    await prisma.attendanceRecord.create({
      data: {
        id: checkOutId,
        userId: EMPLOYEE_ID,
        type: 'CHECK_OUT',
        timestamp: checkOutTime,
        latitude: DEFAULT_LAT,
        longitude: DEFAULT_LNG,
        photoUrl: null,
        status: 'VALID',
      },
    });

    // 3. Create completed session linking both records
    await prisma.attendanceSession.create({
      data: {
        id: sessionId,
        userId: EMPLOYEE_ID,
        checkInRecordId: checkInId,
        checkOutRecordId: checkOutId,
        date: checkInTime,
        status: 'COMPLETED',
      },
    });

    // 4. Backfill sessionId on both records (mirrors production check-in flow)
    await prisma.attendanceRecord.updateMany({
      where: { id: { in: [checkInId, checkOutId] } },
      data: { sessionId },
    });
  }

  console.log('April 2026 attendance seed complete: 30 sessions created.');
}
