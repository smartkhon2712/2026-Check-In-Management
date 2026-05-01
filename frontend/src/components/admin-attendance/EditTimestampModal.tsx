'use client';

import React, { useState, useEffect } from 'react';
import type { AdminAttendanceItem } from '../../types/adminAttendance';
import { toast } from 'sonner';

interface EditTimestampModalProps {
  session: AdminAttendanceItem | null;
  isOpen: boolean;
  saving: boolean;
  onClose: () => void;
  onSave: (
    sessionId: string,
    checkinTime?: string,
    checkoutTime?: string,
  ) => void;
}

function toDatetimeLocal(isoString: string): string {
  if (!isoString) return '';
  const date = new Date(isoString);
  // Shift the date by timezone offset to get local time in ISO format
  const offset = date.getTimezoneOffset() * 60000;
  const localISOTime = new Date(date.getTime() - offset).toISOString().slice(0, 16);
  return localISOTime;
}

function toISO(datetimeLocal: string): string {
  // Convert datetime-local to ISO 8601
  return datetimeLocal ? new Date(datetimeLocal).toISOString() : '';
}

export function EditTimestampModal({
  session,
  isOpen,
  saving,
  onClose,
  onSave,
}: EditTimestampModalProps) {
  const [checkinTime, setCheckinTime] = useState('');
  const [checkoutTime, setCheckoutTime] = useState('');

  useEffect(() => {
    if (session) {
      const ci = toDatetimeLocal(session.checkIn?.timestamp ?? '');
      setCheckinTime(ci);
      // If OPEN session, default checkout time to checkin time as per user request
      setCheckoutTime(toDatetimeLocal(session.checkOut?.timestamp ?? session.checkIn?.timestamp ?? ''));
    }
  }, [session]);

  if (!isOpen || !session) return null;

  const handleSave = () => {
    const ciISO = checkinTime ? toISO(checkinTime) : undefined;
    const coISO = checkoutTime ? toISO(checkoutTime) : undefined;

    // Client-side validation
    if (ciISO && coISO && new Date(ciISO) >= new Date(coISO)) {
      toast.error('Giờ check-in phải trước giờ check-out.');
      return;
    }

    // Check at least one is changed
    if (
      ciISO === session.checkIn?.timestamp &&
      coISO === session.checkOut?.timestamp
    ) {
      toast.error('Không có thay đổi nào.');
      return;
    }

    onSave(
      session.sessionId,
      ciISO !== session.checkIn?.timestamp ? ciISO : undefined,
      coISO !== session.checkOut?.timestamp ? coISO : undefined,
    );
  };

  const isOpen_ = session.status === 'OPEN';

  return (
    <div
      data-testid="edit-timestamp-modal"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: '#fff',
          borderRadius: '12px',
          padding: '24px',
          maxWidth: '440px',
          width: '90%',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '16px',
          }}
        >
          <h2 style={{ fontSize: '18px', fontWeight: 600 }}>
            Chỉnh sửa giờ chấm công
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '20px',
            }}
          >
            ✕
          </button>
        </div>

        <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '16px' }}>
          {session.employee.fullName || session.employee.username} —{' '}
          {session.date}
        </p>

        <div style={{ marginBottom: '12px' }}>
          <label style={{ fontSize: '14px', fontWeight: 500 }}>
            Giờ Check-in
          </label>
          <input
            type="datetime-local"
            value={checkinTime}
            onChange={(e) => setCheckinTime(e.target.value)}
            data-testid="checkin-time-input"
            style={{
              display: 'block',
              width: '100%',
              padding: '8px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              marginTop: '4px',
            }}
          />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontSize: '14px', fontWeight: 500 }}>
            Giờ Check-out{' '}
            {isOpen_ && (
              <span style={{ color: '#94a3b8', fontSize: '12px' }}>
                (phiên đang mở)
              </span>
            )}
          </label>
          <input
            type="datetime-local"
            value={checkoutTime}
            onChange={(e) => setCheckoutTime(e.target.value)}
            data-testid="checkout-time-input"
            style={{
              display: 'block',
              width: '100%',
              padding: '8px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              marginTop: '4px',
              background: '#fff',
              cursor: 'auto',
            }}
          />
        </div>



        <div
          style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}
        >
          <button
            onClick={onClose}
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              border: '1px solid #e2e8f0',
              cursor: 'pointer',
              background: '#fff',
            }}
          >
            Hủy
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            data-testid="save-button"
            style={{
              padding: '8px 16px',
              borderRadius: '6px',
              background: '#6366f1',
              color: '#fff',
              border: 'none',
              cursor: saving ? 'not-allowed' : 'pointer',
              opacity: saving ? 0.7 : 1,
            }}
          >
            {saving ? 'Đang lưu...' : 'Lưu'}
          </button>
        </div>
      </div>
    </div>
  );
}
