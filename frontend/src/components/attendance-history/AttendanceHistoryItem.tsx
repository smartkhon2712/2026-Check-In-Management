import { AttendanceHistoryItem as HistoryItem } from '@/services/attendance.service';

interface AttendanceHistoryItemProps {
  session: HistoryItem;
}

function formatDate(dateStr: string): string {
  const [year, month, day] = dateStr.split('-');
  return `${day}/${month}/${year}`;
}

function formatDateFromTimestamp(isoString: string): string {
  const date = new Date(isoString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
}

function formatTime(isoString: string): string {
  const date = new Date(isoString);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

export function AttendanceHistoryItem({ session }: AttendanceHistoryItemProps) {
  return (
    <div
      className="flex items-center justify-between rounded-lg border border-gray-100 bg-white px-4 py-3 shadow-sm"
      data-testid={`attendance-history-item-${session.sessionId}`}
    >
      <div className="flex flex-col gap-0.5 min-w-[100px]">
        <span className="text-xs text-gray-400">Ngày</span>
        <span className="text-sm font-medium text-gray-800">
          {formatDateFromTimestamp(session.checkIn.timestamp)}
        </span>
      </div>
      <div className="flex flex-col gap-0.5 min-w-[80px]">
        <span className="text-xs text-gray-400">Check-in</span>
        <span className="text-sm font-medium text-green-600">
          {formatTime(session.checkIn.timestamp)}
        </span>
      </div>
      <div className="flex flex-col gap-0.5 min-w-[80px]">
        <span className="text-xs text-gray-400">Check-out</span>
        <span className="text-sm font-medium text-blue-600">
          {session.checkOut ? formatTime(session.checkOut.timestamp) : '—'}
        </span>
      </div>
      <div>
        {session.status === 'COMPLETED' ? (
          <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
            Hoàn thành
          </span>
        ) : (
          <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-700">
            Đang làm việc
          </span>
        )}
      </div>
    </div>
  );
}
