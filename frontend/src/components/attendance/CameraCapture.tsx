import { useState, useRef, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Camera, RefreshCw } from 'lucide-react';

interface CameraCaptureProps {
  onCapture: (blob: Blob) => void;
}

export function CameraCapture({ onCapture }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      setError(null);
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user' },
        audio: false,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError('Không thể truy cập camera. Vui lòng kiểm tra quyền trên trình duyệt.');
      console.error('Camera access error:', err);
    }
  };

  const useMockCamera = async () => {
    try {
      setError(null);
      const response = await fetch('/mock-selfie.png');
      const blob = await response.blob();
      const previewUrl = URL.createObjectURL(blob);
      setPreview(previewUrl);
      onCapture(blob);
    } catch (err) {
      setError('Không thể sử dụng ảnh giả lập.');
    }
  };

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
  }, [stream]);

  const captureImage = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      // Đảm bảo tỷ lệ đúng
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Nén ảnh WEBP với chất lượng 0.8 để đảm bảo dung lượng < 1MB
        canvas.toBlob(
          (blob) => {
            if (blob) {
              const previewUrl = URL.createObjectURL(blob);
              setPreview(previewUrl);
              onCapture(blob);
              stopCamera(); // Dừng camera sau khi chụp
            }
          },
          'image/webp',
          0.8
        );
      }
    }
  };

  const retake = () => {
    setPreview(null);
    startCamera();
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      {error && (
        <div className="text-center space-y-2">
          <p className="text-red-500 text-sm">{error}</p>
          <Button type="button" variant="link" size="sm" onClick={useMockCamera}>
            Thử sử dụng ảnh giả lập (Testing Only)
          </Button>
        </div>
      )}
      
      {!preview && !stream && !error && (
        <Button 
          type="button" 
          onClick={startCamera}
          className="w-full h-32 flex flex-col items-center justify-center bg-muted/50 hover:bg-muted"
          variant="outline"
        >
          <Camera className="h-8 w-8 mb-2" />
          <span>Mở Camera</span>
        </Button>
      )}

      {/* Hiển thị Video stream */}
      <div className={`relative rounded-lg overflow-hidden w-full max-w-sm ${!stream && !preview ? 'hidden' : ''}`}>
        {!preview && (
          <>
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-auto bg-black"
            />
            <Button
              type="button"
              onClick={captureImage}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full w-16 h-16 shadow-lg"
              size="icon"
            >
              <Camera className="h-6 w-6" />
            </Button>
          </>
        )}
        
        {/* Canvas ẩn để xử lý ảnh */}
        <canvas ref={canvasRef} className="hidden" />

        {/* Hiển thị Preview */}
        {preview && (
          <div className="relative">
            <img src={preview} alt="Selfie preview" className="w-full h-auto" />
            <Button
              type="button"
              onClick={retake}
              variant="secondary"
              className="absolute bottom-4 right-4 shadow-lg"
            >
              <RefreshCw className="mr-2 h-4 w-4" />
              Chụp lại
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
