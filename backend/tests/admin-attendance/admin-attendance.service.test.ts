import assert from 'assert';
import { AdminAttendanceService } from '../../src/admin-attendance/admin-attendance.service';
import { NullAuditAdapter } from '../../src/admin-attendance/adapters/null-audit.adapter';

const mockPrisma: any = {
  attendanceSession: {
    findMany: async () => [],
    count: async () => 0,
    findUnique: async () => null,
  },
  attendanceRecord: {
    update: async ({ where, data }: any) => ({ id: where.id, ...data }),
  },
  $transaction: async (cb: any) => await cb(mockPrisma),
};

const nullAudit = new NullAuditAdapter();

(async () => {
  const service = new AdminAttendanceService(mockPrisma, nullAudit);

  console.log('Running AdminAttendanceService tests...');

  // Test 1: getList returns empty result
  const result = await service.getList({ page: 1, limit: 20 });
  assert.equal(result.data.length, 0);
  assert.equal(result.total, 0);
  assert.equal(result.totalPages, 0);
  console.log('✓ Test 1: getList (empty) passed');

  // Test 2: getList throws on invalid date range
  try {
    await service.getList({ startDate: '2026-05-10', endDate: '2026-05-01' });
    assert.fail('Should have thrown INVALID_DATE_RANGE');
  } catch (err: any) {
    assert.equal(err.response?.code, 'INVALID_DATE_RANGE');
  }
  console.log('✓ Test 2: getList (invalid date range) passed');

  // Test 3: updateTimestamps throws NO_CHANGE_PROVIDED when body is empty
  mockPrisma.attendanceSession.findUnique = async () => ({
    id: 'session-1',
    status: 'COMPLETED',
    checkInRecord: { id: 'rec-1', timestamp: new Date('2026-05-01T08:00:00Z') },
    checkOutRecord: {
      id: 'rec-2',
      timestamp: new Date('2026-05-01T17:00:00Z'),
    },
  });

  try {
    await service.updateTimestamps('session-1', {}, 'admin-1');
    assert.fail('Should have thrown NO_CHANGE_PROVIDED');
  } catch (err: any) {
    assert.equal(err.response?.code, 'NO_CHANGE_PROVIDED');
  }
  console.log('✓ Test 3: updateTimestamps (no change provided) passed');

  // Test 4: updateTimestamps throws SESSION_NOT_FOUND
  mockPrisma.attendanceSession.findUnique = async () => null;
  try {
    await service.updateTimestamps(
      'nonexistent',
      { checkinTime: '2026-05-01T08:00:00Z' },
      'admin-1',
    );
    assert.fail('Should have thrown SESSION_NOT_FOUND');
  } catch (err: any) {
    assert.equal(err.response?.code, 'SESSION_NOT_FOUND');
  }
  console.log('✓ Test 4: updateTimestamps (session not found) passed');

  // Test 5: updateTimestamps throws SESSION_NOT_CLOSED when updating checkout on OPEN session
  mockPrisma.attendanceSession.findUnique = async () => ({
    id: 'session-open',
    status: 'OPEN',
    checkInRecord: { id: 'rec-1', timestamp: new Date('2026-05-01T08:00:00Z') },
    checkOutRecord: null,
  });
  try {
    await service.updateTimestamps(
      'session-open',
      { checkoutTime: '2026-05-01T17:00:00Z' },
      'admin-1',
    );
    assert.fail('Should have thrown SESSION_NOT_CLOSED');
  } catch (err: any) {
    assert.equal(err.response?.code, 'SESSION_NOT_CLOSED');
  }
  console.log('✓ Test 5: updateTimestamps (session not closed) passed');

  // Test 6: updateTimestamps throws INVALID_RANGE when checkin >= checkout
  mockPrisma.attendanceSession.findUnique = async () => ({
    id: 'session-1',
    status: 'COMPLETED',
    checkInRecord: { id: 'rec-1', timestamp: new Date('2026-05-01T08:00:00Z') },
    checkOutRecord: {
      id: 'rec-2',
      timestamp: new Date('2026-05-01T17:00:00Z'),
    },
  });
  try {
    await service.updateTimestamps(
      'session-1',
      {
        checkinTime: '2026-05-01T18:00:00Z',
        checkoutTime: '2026-05-01T17:00:00Z',
      },
      'admin-1',
    );
    assert.fail('Should have thrown INVALID_RANGE');
  } catch (err: any) {
    assert.equal(err.response?.code, 'INVALID_RANGE');
  }
  console.log('✓ Test 6: updateTimestamps (invalid range) passed');

  // Test 7: updateTimestamps succeeds
  const updateResult = await service.updateTimestamps(
    'session-1',
    { checkinTime: '2026-05-01T07:30:00Z' },
    'admin-1',
  );
  assert.equal(updateResult.sessionId, 'session-1');
  assert.ok(updateResult.message);
  console.log('✓ Test 7: updateTimestamps (success) passed');

  console.log('All AdminAttendanceService tests passed! (7/7)');
})();
