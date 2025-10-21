import { useRef, useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AlertCircle, Camera } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface CameraViewProps {
  isActive: boolean;
  isDetecting: boolean;
  error: string | null;
  onStream: (stream: MediaStream | null) => void;
  detectionBox?: { x: number; y: number; width: number; height: number } | null;
  gestureDetected?: boolean;
  videoRef?: React.RefObject<HTMLVideoElement>;
}

export function CameraView({
  isActive,
  isDetecting,
  error,
  onStream,
  detectionBox,
  gestureDetected = false,
  videoRef: externalVideoRef,
}: CameraViewProps) {
  const internalVideoRef = useRef<HTMLVideoElement>(null);
  const videoRef = externalVideoRef || internalVideoRef;
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [permissionDenied, setPermissionDenied] = useState(false);

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        setPermissionDenied(false);
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "user",
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        onStream(stream);
      } catch (err) {
        console.error("Camera error:", err);
        setPermissionDenied(true);
        onStream(null);
      }
    };

    if (isActive) {
      startCamera();
    } else {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
        tracks.forEach((track) => track.stop());
        videoRef.current.srcObject = null;
      }
      onStream(null);
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isActive, onStream]);

  useEffect(() => {
    if (!canvasRef.current || !videoRef.current || !detectionBox) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const color = gestureDetected ? "#22c55e" : "#3b82f6";
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.strokeRect(
      detectionBox.x,
      detectionBox.y,
      detectionBox.width,
      detectionBox.height
    );

    const cornerSize = 20;
    ctx.lineWidth = 4;
    
    [[detectionBox.x, detectionBox.y],
     [detectionBox.x + detectionBox.width, detectionBox.y],
     [detectionBox.x, detectionBox.y + detectionBox.height],
     [detectionBox.x + detectionBox.width, detectionBox.y + detectionBox.height]].forEach(([x, y], i) => {
      ctx.beginPath();
      if (i === 0) {
        ctx.moveTo(x, y + cornerSize);
        ctx.lineTo(x, y);
        ctx.lineTo(x + cornerSize, y);
      } else if (i === 1) {
        ctx.moveTo(x - cornerSize, y);
        ctx.lineTo(x, y);
        ctx.lineTo(x, y + cornerSize);
      } else if (i === 2) {
        ctx.moveTo(x, y - cornerSize);
        ctx.lineTo(x, y);
        ctx.lineTo(x + cornerSize, y);
      } else {
        ctx.moveTo(x - cornerSize, y);
        ctx.lineTo(x, y);
        ctx.lineTo(x, y - cornerSize);
      }
      ctx.stroke();
    });
  }, [detectionBox, gestureDetected]);

  const getStatusBadge = () => {
    if (error || permissionDenied) {
      return (
        <Badge variant="destructive" className="gap-1" data-testid="badge-camera-error">
          <AlertCircle className="h-3 w-3" />
          Camera Error
        </Badge>
      );
    }
    if (!isActive) {
      return (
        <Badge variant="secondary" className="gap-1" data-testid="badge-camera-inactive">
          <Camera className="h-3 w-3" />
          Camera Inactive
        </Badge>
      );
    }
    if (gestureDetected) {
      return (
        <Badge className="gap-1 bg-chart-2 text-primary-foreground border-chart-2" data-testid="badge-gesture-detected">
          <div className="h-2 w-2 rounded-full bg-primary-foreground animate-pulse" />
          Gesture Recognized
        </Badge>
      );
    }
    if (isDetecting) {
      return (
        <Badge variant="default" className="gap-1" data-testid="badge-detecting">
          <div className="h-2 w-2 rounded-full bg-primary-foreground animate-pulse" />
          Detecting...
        </Badge>
      );
    }
    return (
      <Badge className="gap-1 bg-primary text-primary-foreground border-primary" data-testid="badge-camera-active">
        <div className="h-2 w-2 rounded-full bg-primary-foreground" />
        Camera Active
      </Badge>
    );
  };

  return (
    <Card className="overflow-hidden p-0 relative">
      <div className="relative w-full aspect-video md:aspect-[4/3] bg-muted overflow-hidden">
        {error && !permissionDenied && (
          <Alert variant="destructive" className="absolute top-4 left-4 right-4 z-20" data-testid="alert-camera-error">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {permissionDenied && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted z-10" data-testid="container-camera-denied">
            <div className="text-center p-6 max-w-md">
              <AlertCircle className="h-12 w-12 text-destructive mx-auto mb-4" data-testid="icon-camera-denied" />
              <h3 className="text-lg font-semibold mb-2" data-testid="text-camera-denied-title">Camera Access Denied</h3>
              <p className="text-sm text-muted-foreground" data-testid="text-camera-denied-description">
                Please allow camera access in your browser settings to use sign language detection.
              </p>
            </div>
          </div>
        )}

        {!isActive && !permissionDenied && !error && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted" data-testid="container-camera-off">
            <div className="text-center">
              <Camera className="h-16 w-16 text-muted-foreground mx-auto mb-4 opacity-50" data-testid="icon-camera-off" />
              <p className="text-sm text-muted-foreground" data-testid="text-camera-off">Camera is off</p>
            </div>
          </div>
        )}

        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className={`w-full h-full object-cover ${!isActive || permissionDenied ? "opacity-0" : ""}`}
          data-testid="video-camera-feed"
        />

        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          data-testid="canvas-detection-overlay"
        />

        <div className={`absolute top-4 left-4 transition-opacity ${isDetecting ? "animate-pulse" : ""}`}>
          {getStatusBadge()}
        </div>

        {isActive && isDetecting && (
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              boxShadow: `inset 0 0 0 3px ${gestureDetected ? "rgba(34, 197, 94, 0.5)" : "rgba(59, 130, 246, 0.5)"}`,
              animation: isDetecting ? "pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite" : "none",
            }}
          />
        )}
      </div>
    </Card>
  );
}
