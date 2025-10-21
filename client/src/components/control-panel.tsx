import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Camera, CameraOff, SwitchCamera, Info } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface ControlPanelProps {
  isActive: boolean;
  onToggleCamera: () => void;
  onSwitchCamera?: () => void;
  disabled?: boolean;
}

export function ControlPanel({
  isActive,
  onToggleCamera,
  onSwitchCamera,
  disabled = false,
}: ControlPanelProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <Button
            onClick={onToggleCamera}
            disabled={disabled}
            size="lg"
            variant={isActive ? "destructive" : "default"}
            className="gap-2 min-w-[180px]"
            data-testid="button-toggle-camera"
          >
            {isActive ? (
              <>
                <CameraOff className="h-5 w-5" />
                Stop Camera
              </>
            ) : (
              <>
                <Camera className="h-5 w-5" />
                Start Camera
              </>
            )}
          </Button>

          {onSwitchCamera && (
            <Button
              onClick={onSwitchCamera}
              disabled={!isActive || disabled}
              variant="outline"
              size="lg"
              className="gap-2"
              data-testid="button-switch-camera"
            >
              <SwitchCamera className="h-5 w-5" />
              Switch
            </Button>
          )}

          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="lg" className="gap-2" data-testid="button-info">
                <Info className="h-5 w-5" />
                Help
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>How to Use SignSpeak</DialogTitle>
                <DialogDescription asChild>
                  <div className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">Getting Started</h4>
                      <ol className="list-decimal list-inside space-y-2 text-sm">
                        <li>Click "Start Camera" to enable your webcam</li>
                        <li>Position your hand in front of the camera</li>
                        <li>Make ASL gestures clearly and steadily</li>
                        <li>Watch the translation appear in real-time</li>
                      </ol>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">Tips for Best Results</h4>
                      <ul className="list-disc list-inside space-y-2 text-sm">
                        <li>Ensure good lighting on your hands</li>
                        <li>Keep your hand in the detection box</li>
                        <li>Hold gestures steady for 1-2 seconds</li>
                        <li>Use a plain background for better detection</li>
                      </ul>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-semibold text-foreground">Privacy</h4>
                      <p className="text-sm">
                        All processing happens locally in your browser. No video or images are
                        uploaded to any server. Your camera feed stays private.
                      </p>
                    </div>
                  </div>
                </DialogDescription>
              </DialogHeader>
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );
}
