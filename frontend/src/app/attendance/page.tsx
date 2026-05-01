'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CameraCapture } from '@/components/attendance/CameraCapture';
import { useLocation } from '@/hooks/useLocation';
import {
  attendanceService,
  AttendanceStatus,
} from '@/services/attendance.service';
import { useAuthStore } from '@/store/authStore';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Loader2, MapPin } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { SidebarLayout } from '@/components/layout/SidebarLayout';
import { toast } from 'sonner';

export default function AttendancePage() {
  const router = useRouter();
  const {
    latitude,
    longitude,
    error: locationError,
    loading: locationLoading,
    fetchLocation,
  } = useLocation();
  const [photoBlob, setPhotoBlob] = useState<Blob | null>(null);
  const [status, setStatus] = useState<AttendanceStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    // Lấy tọa độ
    fetchLocation();

    // Lấy trạng thái điểm danh
    const loadStatus = async () => {
      try {
        const data = await attendanceService.getStatus();
        setStatus(data);
      } catch (err: any) {
        if (err.response?.status !== 401) {
          toast.error(
            err.response?.data?.message ||
              'Lỗi khi tải trạng thái điểm danh. Vui lòng thử lại.',
            { id: 'attendance-status-error' },
          );
        }
      } finally {
        setLoading(false);
      }
    };
    loadStatus();
  }, [fetchLocation, router]);

  const handleSubmit = async (type: 'check-in' | 'check-out') => {
    const finalLat = latitude || (window as any).mockLocation?.latitude;
    const finalLng = longitude || (window as any).mockLocation?.longitude;

    if (!finalLat || !finalLng) {
      setSubmitError('Vui lòng cấp quyền truy cập vị trí trước khi điểm danh.');
      return;
    }
    if (!photoBlob) {
      setSubmitError('Vui lòng chụp ảnh bằng chứng.');
      return;
    }

    setSubmitting(true);
    setSubmitError(null);

    const formData = new FormData();
    formData.append('latitude', finalLat.toString());
    formData.append('longitude', finalLng.toString());
    // Gắn blob với một file name ảo
    formData.append('photo', photoBlob, 'selfie.webp');

    try {
      if (type === 'check-in') {
        await attendanceService.checkIn(formData);
      } else {
        await attendanceService.checkOut(formData);
      }

      // Tải lại trạng thái mới nhất
      const updatedStatus = await attendanceService.getStatus();
      setStatus(updatedStatus);
      setPhotoBlob(null); // Reset photo sau khi submit
      if ((window as any).mockLocation) delete (window as any).mockLocation;
      toast.success(
        type === 'check-in' ? 'Check-in thành công!' : 'Check-out thành công!',
      );
    } catch (err: any) {
      setSubmitError(
        err.response?.data?.message ||
          'Có lỗi xảy ra khi tải lên dữ liệu. Vui lòng thử lại.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const isSessionOpen = status?.status === 'OPEN';
  const isSessionCompleted = status?.status === 'COMPLETED';

  // Check if we have either real or mock location
  const hasLocation =
    !!(latitude && longitude) ||
    !!(typeof window !== 'undefined' && (window as any).mockLocation);

  return (
    <SidebarLayout>
      <div className="container max-w-md mx-auto py-8 px-4 relative z-10">
        <h1 className="text-2xl font-bold mb-6 text-center text-primary">
          Hệ Thống Điểm Danh
        </h1>

        <Card className="mb-6 shadow-lg border-t-4 border-t-indigo-500 bg-white/70 backdrop-blur-xl border-slate-200 text-slate-800">
          <CardHeader>
            <CardTitle className="text-xl">Trạng thái hiện tại</CardTitle>
            <CardDescription className="text-slate-500">
              {isSessionOpen
                ? (new Date(status.session!.date).toDateString() === new Date().toDateString()
                  ? 'Bạn đang trong ca làm việc hôm nay.'
                  : 'Bạn có một phiên làm việc chưa kết thúc từ ngày trước. Vui lòng Check-out để hoàn tất.')
                : isSessionCompleted
                  ? 'Bạn đã kết thúc ca làm việc trước đó. Bạn có thể bắt đầu ca mới.'
                  : 'Bạn chưa bắt đầu ca làm việc.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isSessionOpen && status?.session && (
              <div className="text-sm text-slate-500">
                <p>
                  Giờ bắt đầu:{' '}
                  {new Date(status.session.date).toLocaleDateString()}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="shadow-lg bg-white/70 backdrop-blur-xl border-slate-200 text-slate-800">
            <CardHeader>
              <CardTitle>Ảnh Bằng Chứng</CardTitle>
            </CardHeader>
            <CardContent>
              <CameraCapture
                key={status?.status || 'NO_SESSION'}
                onCapture={setPhotoBlob}
              />
            </CardContent>
          </Card>

          <Card className="shadow-lg bg-white/70 backdrop-blur-xl border-slate-200 text-slate-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-indigo-600" />
                Vị trí GPS
              </CardTitle>
            </CardHeader>
            <CardContent>
              {locationLoading ? (
                <p className="text-sm text-slate-500 flex items-center">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Đang lấy tọa độ...
                </p>
              ) : locationError &&
                !(
                  typeof window !== 'undefined' && (window as any).mockLocation
                ) ? (
                <div className="space-y-2">
                  <Alert
                    variant="destructive"
                    className="bg-red-50 border-red-200 text-red-600"
                  >
                    <AlertDescription>{locationError}</AlertDescription>
                  </Alert>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={fetchLocation}
                      className="text-slate-700 border-slate-300 hover:bg-slate-100"
                    >
                      Thử lại
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="bg-indigo-600 hover:bg-indigo-700 text-white"
                      onClick={() => {
                        // Mock Hà Nội coordinates
                        (window as any).mockLocation = {
                          latitude: 21.0285,
                          longitude: 105.8542,
                        };
                        toast.info(
                          'Đã thiết lập vị trí giả lập: 21.0285, 105.8542. Vui lòng nhấn nút điểm danh.',
                        );
                        // Force update
                        setStatus({ ...status! });
                      }}
                    >
                      Dùng vị trí giả lập
                    </Button>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-green-400 font-medium">
                  {hasLocation
                    ? `Sẵn sàng với tọa độ (${(latitude || 21.0285).toFixed(4)}, ${(longitude || 105.8542).toFixed(4)})`
                    : 'Chưa có tọa độ'}
                </p>
              )}
            </CardContent>
          </Card>

          {submitError && (
            <Alert
              variant="destructive"
              className="bg-red-500/20 border-red-500/50 text-red-200"
            >
              <AlertDescription>{submitError}</AlertDescription>
            </Alert>
          )}

          <Button
            className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 border-0"
            size="lg"
            data-testid="attendance-submit-button"
            disabled={submitting || !photoBlob || !hasLocation}
            onClick={() =>
              handleSubmit(isSessionOpen ? 'check-out' : 'check-in')
            }
          >
            {submitting && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
            {isSessionOpen ? 'Check-out (Kết thúc)' : 'Check-in (Bắt đầu)'}
          </Button>
        </div>
      </div>
    </SidebarLayout>
  );
}
