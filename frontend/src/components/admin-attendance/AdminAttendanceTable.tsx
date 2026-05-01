'use client';

import React from 'react';
import type { AdminAttendanceItem } from '../../types/adminAttendance';
import { AdminAttendanceRow } from './AdminAttendanceRow';

interface AdminAttendanceTableProps {
  sessions: AdminAttendanceItem[];
  loading: boolean;
  onViewPhoto: (session: AdminAttendanceItem) => void;
  onEditTimestamp: (session: AdminAttendanceItem) => void;
}

export function AdminAttendanceTable({
  sessions,
  loading,
  onViewPhoto,
  onEditTimestamp,
}: AdminAttendanceTableProps) {
  const thStyle: React.CSSProperties = {
    padding: '12px 16px',
    textAlign: 'left',
    fontSize: '13px',
    fontWeight: 600,
    color: '#64748b',
    borderBottom: '1px solid #e2e8f0',
  };

  if (loading) {
    return (
      <div
        style={{ padding: '40px', textAlign: 'center', color: '#94a3b8' }}
        data-testid="loading-indicator"
      >
        Đang tải...
      </div>
    );
  }

  if (sessions.length === 0) {
    return (
      <div
        style={{
          padding: '40px',
          textAlign: 'center',
          color: '#94a3b8',
          border: '1px solid #e2e8f0',
          borderRadius: '8px',
        }}
        data-testid="empty-state"
      >
        Không có dữ liệu chấm công.
      </div>
    );
  }

  return (
    <div
      style={{
        overflowX: 'auto',
        borderRadius: '8px',
        border: '1px solid #e2e8f0',
      }}
    >
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <thead style={{ background: '#f8fafc' }}>
          <tr>
            <th style={thStyle}>Nhân viên</th>
            <th style={thStyle}>Ngày</th>
            <th style={thStyle}>Giờ Check-in</th>
            <th style={thStyle}>Giờ Check-out</th>
            <th style={thStyle}>Trạng thái</th>
            <th style={thStyle}>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          {sessions.map((session) => (
            <AdminAttendanceRow
              key={session.sessionId}
              session={session}
              onViewPhoto={() => onViewPhoto(session)}
              onEditTimestamp={() => onEditTimestamp(session)}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
