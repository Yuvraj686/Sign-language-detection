import { useState, useCallback, useRef } from "react";
import { CameraView } from "@/components/camera-view";
import { DetectionResults } from "@/components/detection-results";
import { ControlPanel } from "@/components/control-panel";
import { ThemeToggle } from "@/components/theme-toggle";
import { Hand } from "lucide-react";
import { useGestureDetection } from "@/hooks/use-gesture-detection";

export default function Home() {
  const [cameraActive, setCameraActive] = useState(false);
  const [isDetecting, setIsDetecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const {
    currentGesture,
    confidence,
    detectionBox,
    gestureDetected,
    history,
    clearHistory,
  } = useGestureDetection(videoRef, cameraActive && isDetecting);

  const handleToggleCamera = useCallback(() => {
    setCameraActive((prev) => !prev);
    if (cameraActive) {
      setIsDetecting(false);
      setError(null);
    } else {
      setIsDetecting(true);
    }
  }, [cameraActive]);

  const handleStream = useCallback((newStream: MediaStream | null) => {
    setStream(newStream);
    if (newStream === null && cameraActive) {
      setError("Failed to access camera");
    } else {
      setError(null);
    }
  }, [cameraActive]);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card sticky top-0 z-50" data-testid="header-main">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary rounded-md" data-testid="logo-container">
              <Hand className="h-6 w-6 text-primary-foreground" data-testid="icon-logo" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight" data-testid="text-app-title">SignSpeak</h1>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="text-center space-y-2 mb-8">
            <h2 className="text-3xl md:text-4xl font-bold" data-testid="text-hero-title">
              Real-time Sign Language Detection
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="text-hero-subtitle">
              Translate ASL gestures into English words instantly using your camera
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 space-y-6">
              <CameraView
                isActive={cameraActive}
                isDetecting={isDetecting}
                error={error}
                onStream={handleStream}
                detectionBox={detectionBox}
                gestureDetected={gestureDetected}
                videoRef={videoRef}
              />
              <ControlPanel
                isActive={cameraActive}
                onToggleCamera={handleToggleCamera}
              />
            </div>

            <div className="lg:col-span-2">
              <DetectionResults
                currentGesture={currentGesture}
                confidence={confidence}
                history={history}
                onClearHistory={clearHistory}
              />
            </div>
          </div>

          <div className="mt-12 p-6 bg-muted rounded-lg" data-testid="section-about">
            <h3 className="text-xl font-semibold mb-4" data-testid="text-about-title">About SignSpeak</h3>
            <p className="text-muted-foreground mb-4" data-testid="text-about-description">
              SignSpeak uses advanced machine learning models to recognize American Sign Language (ASL)
              gestures in real-time. The application runs entirely in your browser, ensuring your
              privacy and security.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
              <div className="p-4 bg-background rounded-md" data-testid="card-feature-privacy">
                <h4 className="font-semibold mb-2" data-testid="text-feature-privacy-title">Private & Secure</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-feature-privacy-description">
                  All processing happens locally. Your camera feed never leaves your device.
                </p>
              </div>
              <div className="p-4 bg-background rounded-md" data-testid="card-feature-realtime">
                <h4 className="font-semibold mb-2" data-testid="text-feature-realtime-title">Real-time Detection</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-feature-realtime-description">
                  Instant translation as you make gestures, with confidence scores.
                </p>
              </div>
              <div className="p-4 bg-background rounded-md" data-testid="card-feature-compatible">
                <h4 className="font-semibold mb-2" data-testid="text-feature-compatible-title">Works Everywhere</h4>
                <p className="text-sm text-muted-foreground" data-testid="text-feature-compatible-description">
                  Optimized for both desktop and mobile devices with responsive design.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t mt-16 py-8 bg-card" data-testid="footer-main">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p data-testid="text-footer-tagline">SignSpeak - Bridging communication through technology</p>
          <p className="mt-2" data-testid="text-footer-tech">Built with TensorFlow.js and MediaPipe</p>
        </div>
      </footer>
    </div>
  );
}
