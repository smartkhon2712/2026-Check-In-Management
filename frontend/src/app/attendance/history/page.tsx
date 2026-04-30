'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  attendanceService,
  AttendanceHistoryItem,
  AttendanceHistoryParams,
} from '@/services/attendance.service';
import { SidebarLayout } from '@/components/layout/SidebarLayout';
import { DateRangeFilter } from '@/components/attendance-history/DateRangeFilter';
import { AttendanceHistoryItem as HistoryItemComponent } from '@/components/attendance-history/AttendanceHistoryItem';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, ClipboardList } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const DEFAULT_LIMIT = 10;

export default function AttendanceHistoryPage() {
  const [sessions, setSessions] = useState<AttendanceHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const fetchHistory = useCallback(
    async (page: number, start: string, end: string) => {
      setLoading(true);
      setError(null);
      try {
        const params: AttendanceHistoryParams = {
          page,
          limit: DEFAULT_LIMIT,
        };
        if (start) params.startDate = start;
        if (end) params.endDate = end;

        const result = await attendanceService.getHistory(params);
        setSessions(result.data);
        setTotalPages(result.totalPages);
      } catch (err: any) {
        setError(
          err.response?.data?.message ||
            'Lỗi khi tải lịch sử chấm công. Vui lòng thử lại.',
        );
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    fetchHistory(currentPage, startDate, endDate);
  }, [currentPage, startDate, endDate, fetchHistory]);

  const handleFilter = (start: string, end: string) => {
    setStartDate(start);
    setEndDate(end);
    setCurrentPage(1); // Reset to first page when filter changes
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage((p) => p - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage((p) => p + 1);
  };

  return (
    <SidebarLayout>
      <div className="max-w-3xl mx-auto py-6 px-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ClipboardList className="h-5 w-5" />
              Lịch sử Chấm công
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Date Range Filter */}
            <DateRangeFilter
              startDate={startDate}
              endDate={endDate}
              onFilter={handleFilter}
            />

            {/* Error */}
            {error && (
              <Alert variant="destructive" data-testid="history-error">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Loading */}
            {loading ? (
              <div
                className="flex justify-center py-8"
                data-testid="history-loading"
              >
                <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
              </div>
            ) : sessions.length === 0 ? (
              /* Empty State (E2-E1) */
              <div
                className="flex flex-col items-center justify-center py-12 text-gray-400"
                data-testid="history-empty-state"
              >
                <ClipboardList className="h-12 w-12 mb-3 opacity-30" />
                <p className="text-sm">
                  {startDate || endDate
                    ? 'Không có dữ liệu trong khoảng thời gian đã chọn.'
                    : 'Bạn chưa có lịch sử chấm công nào.'}
                </p>
              </div>
            ) : (
              /* History List (E2-S1) */
              <div className="space-y-2" data-testid="history-list">
                {sessions.map((session) => (
                  <HistoryItemComponent
                    key={session.sessionId}
                    session={session}
                  />
                ))}
              </div>
            )}

            {/* Pagination Controls */}
            {!loading && totalPages > 1 && (
              <div
                className="flex items-center justify-between pt-2"
                data-testid="pagination-controls"
              >
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePrevPage}
                  disabled={currentPage <= 1}
                  data-testid="pagination-prev"
                >
                  ← Trang trước
                </Button>
                <span
                  className="text-sm text-gray-500"
                  data-testid="pagination-info"
                >
                  Trang {currentPage} / {totalPages}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleNextPage}
                  disabled={currentPage >= totalPages}
                  data-testid="pagination-next"
                >
                  Trang sau →
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </SidebarLayout>
  );
}
