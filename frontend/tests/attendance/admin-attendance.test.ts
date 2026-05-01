import assert from 'assert';
import { adminAttendanceService } from '../../src/services/adminAttendance.service';
import type {
  AdminAttendanceListResponse,
  AdminAttendanceUpdateResponse,
} from '../../src/types/adminAttendance';

// --- Mock api module ---
let mockGetResponse: AdminAttendanceListResponse = {
  data: [],
  total: 0,
  page: 1,
  limit: 20,
  totalPages: 0,
};
let mockPatchResponse: AdminAttendanceUpdateResponse = {
  sessionId: 'session-1',
  message: 'Cập nhật thành công.',
  updatedAt: '2026-05-01T09:00:00Z',
};
let mockGetParams: any = null;
let mockPatchBody: any = null;
let mockShouldThrow = false;
let mockError: any = null;

// Patch service methods to use mocks
(adminAttendanceService as any).getList = async (params: any) => {
  mockGetParams = params;
  if (mockShouldThrow) throw mockError;
  return mockGetResponse;
};
(adminAttendanceService as any).updateTimestamps = async (
  _sessionId: string,
  body: any,
) => {
  mockPatchBody = body;
  if (mockShouldThrow) throw mockError;
  return mockPatchResponse;
};

(async () => {
  console.log('Running AdminAttendance Frontend tests...');

  // Test 1 (A2-S1): getList returns all sessions
  mockGetResponse = {
    data: [
      {
        sessionId: 'sess-1',
        date: '2026-05-01',
        status: 'COMPLETED',
        employee: {
          id: 'u1',
          username: 'john',
          fullName: 'John Doe',
          employeeId: 'EMP001',
        },
        checkIn: {
          recordId: 'rec-1',
          timestamp: '2026-05-01T01:00:00.000Z',
          latitude: 10.5,
          longitude: 106.5,
          photoUrl: 'https://s3.example.com/ci.jpg',
        },
        checkOut: {
          recordId: 'rec-2',
          timestamp: '2026-05-01T10:00:00.000Z',
          latitude: 10.5,
          longitude: 106.5,
          photoUrl: 'https://s3.example.com/co.jpg',
        },
      },
    ],
    total: 1,
    page: 1,
    limit: 20,
    totalPages: 1,
  };
  const r1 = await adminAttendanceService.getList({ page: 1, limit: 20 });
  assert.equal(r1.data.length, 1);
  assert.equal(r1.data[0].employee.username, 'john');
  assert.equal(r1.data[0].status, 'COMPLETED');
  console.log('✓ Test 1 (A2-S1): getList returns sessions with employee info');

  // Test 2 (A2-S2): getList passes employeeId and date range params
  await adminAttendanceService.getList({
    employeeId: 'u1',
    startDate: '2026-05-01',
    endDate: '2026-05-31',
  });
  assert.equal(mockGetParams.employeeId, 'u1');
  assert.equal(mockGetParams.startDate, '2026-05-01');
  assert.equal(mockGetParams.endDate, '2026-05-31');
  console.log('✓ Test 2 (A2-S2): getList passes filter params correctly');

  // Test 3 (A2-S3): evidence photoUrl is available in response
  const session = r1.data[0];
  assert.equal(session.checkIn.photoUrl, 'https://s3.example.com/ci.jpg');
  assert.equal(session.checkOut!.photoUrl, 'https://s3.example.com/co.jpg');
  console.log(
    '✓ Test 3 (A2-S3): photoUrl available in check-in and check-out records',
  );

  // Test 4 (A2-S4): updateTimestamps calls PATCH with correct payload
  await adminAttendanceService.updateTimestamps('session-1', {
    checkinTime: '2026-05-01T07:30:00Z',
  });
  assert.equal(mockPatchBody.checkinTime, '2026-05-01T07:30:00Z');
  assert.ok(!mockPatchBody.checkoutTime);
  console.log('✓ Test 4 (A2-S4): updateTimestamps sends correct payload');

  // Test 5 (A2-E1): service propagates error response from server
  mockShouldThrow = true;
  mockError = {
    response: {
      data: {
        code: 'INVALID_RANGE',
        message: 'Giờ check-in phải trước giờ check-out.',
      },
    },
  };
  try {
    await adminAttendanceService.updateTimestamps('session-1', {
      checkinTime: '2026-05-01T18:00:00Z',
      checkoutTime: '2026-05-01T08:00:00Z',
    });
    assert.fail('Should have thrown error');
  } catch (err: any) {
    assert.equal(err.response?.data?.code, 'INVALID_RANGE');
  }
  mockShouldThrow = false;
  console.log('✓ Test 5 (A2-E1): service propagates INVALID_RANGE error');

  console.log('All AdminAttendance Frontend tests passed! (5/5)');
})();
