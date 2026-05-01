'use client';

import React from 'react';
import type { AdminAttendanceItem } from '../../types/adminAttendance';

interface AdminAttendanceRowProps {
  session: AdminAttendanceItem;
  onViewPhoto: () => void;
  onEditTimestamp: () => void;
}

function formatTime(isoString: string | undefined | null): string {
  if (!isoString) return '—';
  return new Date(isoString).toLocaleTimeString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-');
  return `${day}/${month}/${year}`;
}

export function AdminAttendanceRow({
  session,
  onViewPhoto,
  onEditTimestamp,
}: AdminAttendanceRowProps) {
  return (
    <tr data-testid={`admin-attendance-row-${session.sessionId}`}>
      <td style={{ padding: '12px 16px' }}>
        <div style={{ fontWeight: 500 }}>
          {session.employee.fullName || session.employee.username}
        </div>
        {session.employee.fullName && (
          <div style={{ fontSize: '12px', color: '#94a3b8' }}>
            {session.employee.username}
          </div>
        )}
      </td>
      <td style={{ padding: '12px 16px' }}>{formatDate(session.date)}</td>
      <td style={{ padding: '12px 16px' }}>
        {formatTime(session.checkIn?.timestamp)}
      </td>
      <td style={{ padding: '12px 16px' }}>
        {formatTime(session.checkOut?.timestamp)}
      </td>
      <td style={{ padding: '12px 16px' }}>
        <span
          style={{
            padding: '2px 8px',
            borderRadius: '12px',
            fontSize: '12px',
            fontWeight: 500,
            background: session.status === 'COMPLETED' ? '#dcfce7' : '#fef9c3',
            color: session.status === 'COMPLETED' ? '#16a34a' : '#ca8a04',
          }}
        >
          {session.status === 'COMPLETED' ? 'Hoàn tất' : 'Đang mở'}
        </span>
      </td>
      <td style={{ padding: '12px 16px' }}>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={onViewPhoto}
            data-testid={`view-photo-btn-${session.sessionId}`}
            style={{
              padding: '4px 10px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              background: '#fff',
              cursor: 'pointer',
              fontSize: '13px',
            }}
          >
            Xem ảnh
          </button>
          <button
            onClick={onEditTimestamp}
            data-testid={`edit-btn-${session.sessionId}`}
            style={{
              padding: '4px 10px',
              borderRadius: '6px',
              border: 'none',
              background: '#6366f1',
              color: '#fff',
              cursor: 'pointer',
              fontSize: '13px',
            }}
          >
            Sửa giờ
          </button>
        </div>
      </td>
    </tr>
  );
}
