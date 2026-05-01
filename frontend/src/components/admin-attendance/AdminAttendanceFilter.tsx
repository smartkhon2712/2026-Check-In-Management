'use client';

import React from 'react';

interface EmployeeOption {
  id: string;
  username: string;
  full_name?: string | null;
}

interface AdminAttendanceFilterProps {
  employees: EmployeeOption[];
  filterEmployeeId: string;
  startDate: string;
  endDate: string;
  onSearch: (employeeId: string, startDate: string, endDate: string) => void;
}

export function AdminAttendanceFilter({
  employees,
  filterEmployeeId,
  startDate,
  endDate,
  onSearch,
}: AdminAttendanceFilterProps) {
  const [localEmployeeId, setLocalEmployeeId] =
    React.useState(filterEmployeeId);
  const [localStart, setLocalStart] = React.useState(startDate);
  const [localEnd, setLocalEnd] = React.useState(endDate);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(localEmployeeId, localStart, localEnd);
  };

  return (
    <form
      onSubmit={handleSearch}
      style={{
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap',
        marginBottom: '16px',
      }}
    >
      <select
        value={localEmployeeId}
        onChange={(e) => setLocalEmployeeId(e.target.value)}
        data-testid="employee-select"
        style={{
          padding: '8px',
          borderRadius: '6px',
          border: '1px solid #e2e8f0',
          minWidth: '180px',
        }}
      >
        <option value="">Tất cả nhân viên</option>
        {employees.map((emp) => (
          <option key={emp.id} value={emp.id}>
            {emp.full_name || emp.username}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={localStart}
        onChange={(e) => setLocalStart(e.target.value)}
        data-testid="start-date-input"
        style={{
          padding: '8px',
          borderRadius: '6px',
          border: '1px solid #e2e8f0',
        }}
      />

      <input
        type="date"
        value={localEnd}
        onChange={(e) => setLocalEnd(e.target.value)}
        data-testid="end-date-input"
        style={{
          padding: '8px',
          borderRadius: '6px',
          border: '1px solid #e2e8f0',
        }}
      />

      <button
        type="submit"
        data-testid="search-button"
        style={{
          padding: '8px 20px',
          borderRadius: '6px',
          background: '#6366f1',
          color: '#fff',
          border: 'none',
          cursor: 'pointer',
        }}
      >
        Tìm kiếm
      </button>
    </form>
  );
}
