import assert from "assert";
import { AttendanceService } from "../../src/attendance/attendance.service";

// Mock objects
const mockPrisma: any = {
  attendanceSession: {
    findFirst: async () => null,
    create: async ({ data }: any) => ({ id: 'session-1', ...data }),
    update: async ({ where, data }: any) => ({ id: where.id, ...data }),
  },
  attendanceRecord: {
    create: async ({ data }: any) => ({ id: 'record-1', ...data }),
    update: async ({ where, data }: any) => ({ id: where.id, ...data }),
  },
  $transaction: async (cb: any) => await cb(mockPrisma),
};

const mockStorage: any = {
  uploadPhoto: async () => 'https://example.com/photo.webp',
};

(async () => {
  const service = new AttendanceService(mockPrisma, mockStorage);

  console.log('Running AttendanceService tests...');

  // Test 1: getStatus when no session exists
  const status1 = await service.getStatus('user-1');
  assert.equal(status1.status, 'NO_SESSION');
  console.log('✓ Test 1: getStatus (NO_SESSION) passed');

  // Test 2: checkIn
  const mockFile = { buffer: Buffer.from('test') } as any;
  const session = await service.checkIn('user-1', 10.5, 106.5, mockFile);
  assert.equal(session.id, 'session-1');
  assert.equal(session.status, 'OPEN');
  console.log('✓ Test 2: checkIn passed');

  // Test 3: checkIn fails if already has OPEN session
  mockPrisma.attendanceSession.findFirst = async () => ({ id: 'session-1', status: 'OPEN' });
  try {
    await service.checkIn('user-1', 10.5, 106.5, mockFile);
    assert.fail('Should have thrown error for existing session');
  } catch (err: any) {
    assert.equal(err.message, 'Bạn đang có một phiên làm việc chưa kết thúc. Vui lòng Check-out trước.');
  }
  console.log('✓ Test 3: checkIn (integrity check) passed');

  // Test 4: checkOut
  const completedSession = await service.checkOut('user-1', 10.5, 106.5, mockFile);
  assert.equal(completedSession.status, 'COMPLETED');
  console.log('✓ Test 4: checkOut passed');

  console.log('All AttendanceService tests passed!');
})();
