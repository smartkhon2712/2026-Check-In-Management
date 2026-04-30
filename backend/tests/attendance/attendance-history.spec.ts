import assert from 'assert';
import { AttendanceService } from '../../src/attendance/attendance.service';

// Shared session data used in tests
const SESSION_OPEN = {
  id: 'session-1',
  userId: 'user-1',
  status: 'OPEN',
  date: new Date('2026-05-01T00:00:00.000Z'),
  checkInRecordId: 'record-in-1',
  checkOutRecordId: null,
  checkInRecord: {
    id: 'record-in-1',
    timestamp: new Date('2026-05-01T08:00:00.000Z'),
    latitude: 10.5,
    longitude: 106.5,
    photoUrl: 'https://example.com/checkin.webp',
  },
  checkOutRecord: null,
};

const SESSION_COMPLETED = {
  id: 'session-2',
  userId: 'user-1',
  status: 'COMPLETED',
  date: new Date('2026-04-30T00:00:00.000Z'),
  checkInRecordId: 'record-in-2',
  checkOutRecordId: 'record-out-2',
  checkInRecord: {
    id: 'record-in-2',
    timestamp: new Date('2026-04-30T08:00:00.000Z'),
    latitude: 10.5,
    longitude: 106.5,
    photoUrl: 'https://example.com/checkin2.webp',
  },
  checkOutRecord: {
    id: 'record-out-2',
    timestamp: new Date('2026-04-30T17:00:00.000Z'),
    latitude: 10.5,
    longitude: 106.5,
    photoUrl: 'https://example.com/checkout2.webp',
  },
};

// Mock Prisma with history support
const mockPrisma: any = {
  attendanceSession: {
    findFirst: async () => null,
    findMany: async () => [SESSION_OPEN, SESSION_COMPLETED],
    count: async () => 2,
    create: async ({ data }: any) => ({ id: 'session-new', ...data }),
    update: async ({ where, data }: any) => ({ id: where.id, ...data }),
  },
  attendanceRecord: {
    create: async ({ data }: any) => ({ id: 'record-new', ...data }),
    update: async ({ where, data }: any) => ({ id: where.id, ...data }),
  },
  $transaction: async (cb: any) => await cb(mockPrisma),
};

const mockStorage: any = {
  uploadPhoto: async () => 'https://example.com/photo.webp',
};

(async () => {
  const service = new AttendanceService(mockPrisma, mockStorage);

  console.log('Running AttendanceHistory tests...');

  // -----------------------------------------------------------------------
  // E2-S1: Trả về danh sách lịch sử phân trang khi không có filter
  // -----------------------------------------------------------------------
  const result1 = await service.getHistory('user-1');
  assert.equal(result1.data.length, 2);
  assert.equal(result1.total, 2);
  assert.equal(result1.page, 1);
  assert.equal(result1.limit, 10);
  assert.equal(result1.totalPages, 1);
  // Verify data shape
  const firstItem = result1.data[0];
  assert.ok(firstItem.sessionId);
  assert.ok(firstItem.date);
  assert.ok(firstItem.status);
  assert.ok(firstItem.checkIn);
  assert.ok(firstItem.checkIn.timestamp);
  console.log('✓ Test 1 (E2-S1): getHistory returns paginated list');

  // -----------------------------------------------------------------------
  // E2-E1: Trả về data rỗng và total=0 khi không có lịch sử
  // -----------------------------------------------------------------------
  mockPrisma.attendanceSession.findMany = async () => [];
  mockPrisma.attendanceSession.count = async () => 0;
  const result2 = await service.getHistory('user-empty');
  assert.deepEqual(result2.data, []);
  assert.equal(result2.total, 0);
  assert.equal(result2.totalPages, 0);
  console.log('✓ Test 2 (E2-E1): Empty state returns data:[] total:0');

  // Restore mock
  mockPrisma.attendanceSession.findMany = async () => [
    SESSION_OPEN,
    SESSION_COMPLETED,
  ];
  mockPrisma.attendanceSession.count = async () => 2;

  // -----------------------------------------------------------------------
  // E2-S2: Lọc đúng theo startDate + endDate (no error for valid range)
  // -----------------------------------------------------------------------
  const result3 = await service.getHistory(
    'user-1',
    '2026-04-01',
    '2026-05-01',
  );
  assert.equal(result3.total, 2);
  console.log('✓ Test 3 (E2-S2): Date filter works with valid range');

  // -----------------------------------------------------------------------
  // BR-U4-06: startDate > endDate trả về 400
  // -----------------------------------------------------------------------
  try {
    await service.getHistory('user-1', '2026-05-01', '2026-04-01');
    assert.fail('Should have thrown for invalid date range');
  } catch (err: any) {
    assert.ok(
      err.message.includes('startDate') || err.message.includes('Ngày bắt đầu'),
    );
  }
  console.log('✓ Test 4 (BR-U4-06): startDate > endDate throws 400');

  // -----------------------------------------------------------------------
  // Phân trang: page 2 với limit 1 → totalPages=2
  // -----------------------------------------------------------------------
  mockPrisma.attendanceSession.findMany = async () => [SESSION_COMPLETED];
  mockPrisma.attendanceSession.count = async () => 2;
  const result5 = await service.getHistory(
    'user-1',
    undefined,
    undefined,
    2,
    1,
  );
  assert.equal(result5.data.length, 1);
  assert.equal(result5.page, 2);
  assert.equal(result5.limit, 1);
  assert.equal(result5.totalPages, 2);
  console.log('✓ Test 5: Pagination works (page 2, limit 1)');

  console.log('\nAll AttendanceHistory tests passed!');
})();
