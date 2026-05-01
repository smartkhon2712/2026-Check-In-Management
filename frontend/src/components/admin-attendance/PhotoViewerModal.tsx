'use client';

import React from 'react';
import type { AdminAttendanceItem } from '../../types/adminAttendance';

interface PhotoViewerModalProps {
  session: AdminAttendanceItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export function PhotoViewerModal({
  session,
  isOpen,
  onClose,
}: PhotoViewerModalProps) {
  if (!isOpen || !session) return null;

  return (
    <div
      data-testid="photo-viewer-modal"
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
          maxWidth: '700px',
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
            Ảnh bằng chứng —{' '}
            {session.employee.fullName || session.employee.username} —{' '}
            {session.date}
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

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
          }}
        >
          <div>
            <p style={{ fontWeight: 500, marginBottom: '8px' }}>Check-in</p>
            {session.checkIn?.photoUrl ? (
              <img
                src={session.checkIn.photoUrl}
                alt="Check-in photo"
                style={{
                  width: '100%',
                  borderRadius: '8px',
                  objectFit: 'cover',
                }}
                data-testid="checkin-photo"
              />
            ) : (
              <div
                style={{
                  background: '#f1f5f9',
                  borderRadius: '8px',
                  height: '160px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#94a3b8',
                  fontSize: '14px',
                }}
              >
                Không có ảnh
              </div>
            )}
          </div>

          <div>
            <p style={{ fontWeight: 500, marginBottom: '8px' }}>Check-out</p>
            {session.checkOut?.photoUrl ? (
              <img
                src={session.checkOut.photoUrl}
                alt="Check-out photo"
                style={{
                  width: '100%',
                  borderRadius: '8px',
                  objectFit: 'cover',
                }}
                data-testid="checkout-photo"
              />
            ) : (
              <div
                style={{
                  background: '#f1f5f9',
                  borderRadius: '8px',
                  height: '160px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#94a3b8',
                  fontSize: '14px',
                }}
              >
                {session.status === 'OPEN' ? 'Chưa check-out' : 'Không có ảnh'}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
