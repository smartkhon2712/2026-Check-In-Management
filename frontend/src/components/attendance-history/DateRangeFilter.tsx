'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

interface DateRangeFilterProps {
  startDate: string;
  endDate: string;
  onFilter: (startDate: string, endDate: string) => void;
}

export function DateRangeFilter({
  startDate,
  endDate,
  onFilter,
}: DateRangeFilterProps) {
  const [localStart, setLocalStart] = useState(startDate);
  const [localEnd, setLocalEnd] = useState(endDate);

  const handleFilter = () => {
    // Client-side validation: startDate <= endDate
    if (localStart && localEnd && new Date(localStart) > new Date(localEnd)) {
      toast.error('Ngày bắt đầu phải trước hoặc bằng ngày kết thúc.');
      return;
    }
    onFilter(localStart, localEnd);
  };

  const handleClear = () => {
    setLocalStart('');
    setLocalEnd('');
    onFilter('', '');
  };

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-3">
      <div className="flex flex-col gap-1">
        <label htmlFor="startDate" className="text-sm text-gray-600">
          Từ ngày
        </label>
        <input
          id="startDate"
          type="date"
          value={localStart}
          onChange={(e) => {
            setLocalStart(e.target.value);
          }}
          className="w-40 rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          data-testid="filter-start-date"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="endDate" className="text-sm text-gray-600">
          Đến ngày
        </label>
        <input
          id="endDate"
          type="date"
          value={localEnd}
          onChange={(e) => {
            setLocalEnd(e.target.value);
          }}
          className="w-40 rounded-md border border-gray-300 px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          data-testid="filter-end-date"
        />
      </div>
      <div className="flex gap-2">
        <Button onClick={handleFilter} size="sm" data-testid="filter-button">
          Lọc
        </Button>
        {(localStart || localEnd) && (
          <Button
            onClick={handleClear}
            size="sm"
            variant="outline"
            data-testid="filter-clear-button"
          >
            Xóa lọc
          </Button>
        )}
      </div>
    </div>
  );
}
