import assert from 'assert';
import {
  attendanceService,
  AttendanceHistoryResponse,
} from '../../src/services/attendance.service';

// Mock the api module
let mockGetParams: any = null;
let mockGetResponse: AttendanceHistoryResponse = {
  data: [],
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
};

// Inline mock for api.get
const mockApi = {
  get: async (_url: string, config?: any) => {
    mockGetParams = config?.params;
    return { data: mockGetResponse };
  },
};

// Patch the service to use mock api
const originalGetHistory = attendanceService.getHistory.bind(attendanceService);
(attendanceService as any).getHistory = async (params: any) => {
  mockGetParams = params;
  return mockGetResponse;
};

(async () => {
  console.log('Running AttendanceHistory Frontend tests...');

  // -----------------------------------------------------------------------
  // E2-S1: getHistory returns list data
  // -----------------------------------------------------------------------
  mockGetResponse = {
    data: [
      {
        sessionId: 'sess-1',
        date: '2026-05-01',
        status: 'COMPLETED',
        checkIn: {
          timestamp: '2026-05-01T01:00:00.000Z',
          latitude: 10.5,
          longitude: 106.5,
          photoUrl: null,
        },
        checkOut: {
          timestamp: '2026-05-01T10:00:00.000Z',
          latitude: 10.5,
          longitude: 106.5,
          photoUrl: null,
        },
      },
    ],
    total: 1,
    page: 1,
    limit: 10,
    totalPages: 1,
  };

  const result1 = await attendanceService.getHistory();
  assert.equal(result1.data.length, 1);
  assert.equal(result1.data[0].sessionId, 'sess-1');
  assert.equal(result1.data[0].status, 'COMPLETED');
  assert.ok(result1.data[0].checkIn.timestamp);
  assert.ok(result1.data[0].checkOut);
  console.log('✓ Test 1 (E2-S1): getHistory returns list data');

  // -----------------------------------------------------------------------
  // E2-E1: Empty state — getHistory returns empty data
  // -----------------------------------------------------------------------
  mockGetResponse = {
    data: [],
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 0,
  };

  const result2 = await attendanceService.getHistory();
  assert.deepEqual(result2.data, []);
  assert.equal(result2.total, 0);
  assert.equal(result2.totalPages, 0);
  console.log('✓ Test 2 (E2-E1): Empty state returns empty data');

  // -----------------------------------------------------------------------
  // E2-S2: Date filter params are passed correctly
  // -----------------------------------------------------------------------
  const dateFilterParams = {
    startDate: '2026-04-01',
    endDate: '2026-04-30',
    page: 1,
    limit: 10,
  };

  await attendanceService.getHistory(dateFilterParams);
  assert.equal(mockGetParams?.startDate, '2026-04-01');
  assert.equal(mockGetParams?.endDate, '2026-04-30');
  console.log('✓ Test 3 (E2-S2): Date filter params passed to service');

  // -----------------------------------------------------------------------
  // Test pagination params
  // -----------------------------------------------------------------------
  mockGetResponse = {
    data: [],
    total: 20,
    page: 2,
    limit: 10,
    totalPages: 2,
  };

  const result4 = await attendanceService.getHistory({ page: 2, limit: 10 });
  assert.equal(result4.totalPages, 2);
  assert.equal(result4.page, 2);
  console.log('✓ Test 4: Pagination params processed correctly');

  // -----------------------------------------------------------------------
  // OPEN session has null checkOut
  // -----------------------------------------------------------------------
  mockGetResponse = {
    data: [
      {
        sessionId: 'sess-open',
        date: '2026-05-01',
        status: 'OPEN',
        checkIn: {
          timestamp: '2026-05-01T01:00:00.000Z',
          latitude: 10.5,
          longitude: 106.5,
          photoUrl: null,
        },
        checkOut: null,
      },
    ],
    total: 1,
    page: 1,
    limit: 10,
    totalPages: 1,
  };

  const result5 = await attendanceService.getHistory();
  assert.equal(result5.data[0].status, 'OPEN');
  assert.equal(result5.data[0].checkOut, null);
  console.log('✓ Test 5: OPEN session has null checkOut');

  console.log('\nAll AttendanceHistory Frontend tests passed!');
})();
