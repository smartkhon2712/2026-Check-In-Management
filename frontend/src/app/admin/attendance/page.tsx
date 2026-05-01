'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { SidebarLayout } from '@/components/layout/SidebarLayout';
import { AdminAttendanceFilter } from '@/components/admin-attendance/AdminAttendanceFilter';
import { AdminAttendanceTable } from '@/components/admin-attendance/AdminAttendanceTable';
import { PhotoViewerModal } from '@/components/admin-attendance/PhotoViewerModal';
import { EditTimestampModal } from '@/components/admin-attendance/EditTimestampModal';
import { PaginationControls } from '@/components/admin-attendance/PaginationControls';
import { adminAttendanceService } from '@/services/adminAttendance.service';
import { usersService } from '@/services/users.service';
import type { AdminAttendanceItem } from '@/types/adminAttendance';
import { toast } from 'sonner';

interface EmployeeOption {
  id: string;
  username: string;
  full_name?: string | null;
}

export default function AdminAttendancePage() {
  const [sessions, setSessions] = useState<AdminAttendanceItem[]>([]);
  const [employees, setEmployees] = useState<EmployeeOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);

  // Filter state
  const [filterEmployeeId, setFilterEmployeeId] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Modal state
  const [selectedSession, setSelectedSession] =
    useState<AdminAttendanceItem | null>(null);
  const [modalMode, setModalMode] = useState<'photo' | 'edit' | null>(null);
  const [saving, setSaving] = useState(false);

  const fetchSessions = useCallback(
    async (page: number, empId: string, start: string, end: string) => {
      setLoading(true);
      setError(null);
      try {
        const result = await adminAttendanceService.getList({
          ...(empId ? { employeeId: empId } : {}),
          ...(start ? { startDate: start } : {}),
          ...(end ? { endDate: end } : {}),
          page,
          limit: 20,
        });
        setSessions(result.data);
        setTotalPages(result.totalPages);
      } catch {
        setError('Không thể tải dữ liệu chấm công. Vui lòng thử lại.');
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  // Load employee list for filter dropdown
  useEffect(() => {
    usersService
      .getUsers(1, '')
      .then((res) => {
        const items = (res as any).data ?? (res as any).items ?? [];
        setEmployees(
          items.map((u: any) => ({
            id: u.id,
            username: u.username,
            full_name: u.full_name,
          })),
        );
      })
      .catch(() => {
        // non-critical: filter will still show "All employees" option
      });
  }, []);

  useEffect(() => {
    fetchSessions(currentPage, filterEmployeeId, startDate, endDate);
  }, [currentPage, filterEmployeeId, startDate, endDate, fetchSessions]);

  const handleSearch = (empId: string, start: string, end: string) => {
    setFilterEmployeeId(empId);
    setStartDate(start);
    setEndDate(end);
    setCurrentPage(1);
  };

  const handleSaveTimestamps = async (
    sessionId: string,
    checkinTime?: string,
    checkoutTime?: string,
  ) => {
    setSaving(true);
    try {
      await adminAttendanceService.updateTimestamps(sessionId, {
        ...(checkinTime ? { checkinTime } : {}),
        ...(checkoutTime ? { checkoutTime } : {}),
      });
      toast.success('Cập nhật giờ chấm công thành công!');
      setModalMode(null);
      setSelectedSession(null);
      // Refresh the list
      fetchSessions(currentPage, filterEmployeeId, startDate, endDate);
    } catch (err: any) {
      const code = err?.response?.data?.code;
      const msg = err?.response?.data?.message;
      toast.error(
        msg ||
          (code === 'INVALID_RANGE'
            ? 'Giờ check-in phải trước giờ check-out.'
            : 'Lỗi cập nhật. Vui lòng thử lại.'),
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <SidebarLayout>
      <div style={{ padding: '24px' }}>
        <h1 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '20px' }}>
          Quản lý Chấm công Hệ thống
        </h1>

        <AdminAttendanceFilter
          employees={employees}
          filterEmployeeId={filterEmployeeId}
          startDate={startDate}
          endDate={endDate}
          onSearch={handleSearch}
        />

        {error && (
          <div
            style={{
              padding: '12px',
              background: '#fee2e2',
              borderRadius: '6px',
              marginBottom: '12px',
              color: '#b91c1c',
            }}
          >
            {error}
          </div>
        )}



        <AdminAttendanceTable
          sessions={sessions}
          loading={loading}
          onViewPhoto={(session) => {
            setSelectedSession(session);
            setModalMode('photo');
          }}
          onEditTimestamp={(session) => {
            setSelectedSession(session);
            setModalMode('edit');
          }}
        />

        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />

        <PhotoViewerModal
          session={selectedSession}
          isOpen={modalMode === 'photo'}
          onClose={() => {
            setModalMode(null);
            setSelectedSession(null);
          }}
        />

        <EditTimestampModal
          session={selectedSession}
          isOpen={modalMode === 'edit'}
          saving={saving}
          onClose={() => {
            setModalMode(null);
            setSelectedSession(null);
          }}
          onSave={handleSaveTimestamps}
        />
      </div>
    </SidebarLayout>
  );
}
