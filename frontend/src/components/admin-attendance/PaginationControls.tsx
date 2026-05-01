'use client';

import React from 'react';

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function PaginationControls({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationControlsProps) {
  if (totalPages <= 1) return null;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginTop: '16px',
        justifyContent: 'center',
      }}
    >
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        data-testid="prev-page-btn"
        style={{
          padding: '6px 14px',
          borderRadius: '6px',
          border: '1px solid #e2e8f0',
          background: currentPage <= 1 ? '#f1f5f9' : '#fff',
          cursor: currentPage <= 1 ? 'not-allowed' : 'pointer',
          color: currentPage <= 1 ? '#94a3b8' : '#1e293b',
        }}
      >
        Trước
      </button>

      <span style={{ fontSize: '14px', color: '#64748b' }}>
        Trang {currentPage} / {totalPages}
      </span>

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        data-testid="next-page-btn"
        style={{
          padding: '6px 14px',
          borderRadius: '6px',
          border: '1px solid #e2e8f0',
          background: currentPage >= totalPages ? '#f1f5f9' : '#fff',
          cursor: currentPage >= totalPages ? 'not-allowed' : 'pointer',
          color: currentPage >= totalPages ? '#94a3b8' : '#1e293b',
        }}
      >
        Sau
      </button>
    </div>
  );
}
