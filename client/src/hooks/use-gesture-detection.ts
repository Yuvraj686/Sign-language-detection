import { useEffect, useRef, useState, useCallback } from "react";
import { GestureDetector, GestureResult, DetectionBox } from "@/lib/gesture-detector";
import { DetectedGesture } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useQuery, useMutation } from "@tanstack/react-query";

export function useGestureDetection(
  videoRef: React.RefObject<HTMLVideoElement>,
  isActive: boolean
) {
  const detectorRef = useRef<GestureDetector | null>(null);
  const [currentGesture, setCurrentGesture] = useState<string | null>(null);
  const [confidence, setConfidence] = useState(0);
  const [detectionBox, setDetectionBox] = useState<DetectionBox | null>(null);
  const [gestureDetected, setGestureDetected] = useState(false);
  const lastGestureRef = useRef<string | null>(null);
  const gestureTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { data: history = [] } = useQuery<DetectedGesture[]>({
    queryKey: ['/api/gestures/recent'],
    enabled: isActive,
  });

  const saveGestureMutation = useMutation({
    mutationFn: async (gesture: { gesture: string; confidence: number }) => {
      return await apiRequest("POST", "/api/gestures", gesture);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/gestures/recent'] });
    },
  });

  const clearHistoryMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("DELETE", "/api/gestures", {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/gestures/recent'] });
    },
  });

  const handleResults = useCallback((result: GestureResult | null, box: DetectionBox | null) => {
    setDetectionBox(box);

    if (result) {
      setCurrentGesture(result.gesture);
      setConfidence(result.confidence);
      setGestureDetected(true);

      if (result.gesture !== lastGestureRef.current) {
        lastGestureRef.current = result.gesture;

        saveGestureMutation.mutate({
          gesture: result.gesture,
          confidence: result.confidence,
        });
      }

      if (gestureTimeoutRef.current) {
        clearTimeout(gestureTimeoutRef.current);
      }

      gestureTimeoutRef.current = setTimeout(() => {
        setGestureDetected(false);
      }, 500);
    } else {
      if (gestureTimeoutRef.current) {
        clearTimeout(gestureTimeoutRef.current);
      }
      
      gestureTimeoutRef.current = setTimeout(() => {
        setCurrentGesture(null);
        setConfidence(0);
        setGestureDetected(false);
        lastGestureRef.current = null;
      }, 2000);
    }
  }, [saveGestureMutation]);

  useEffect(() => {
    const videoElement = videoRef.current;
    
    if (!videoElement || !isActive) {
      if (detectorRef.current) {
        detectorRef.current.stop();
        detectorRef.current = null;
      }
      return;
    }

    const initDetector = async () => {
      const detector = new GestureDetector();
      detectorRef.current = detector;

      const checkVideoReady = setInterval(async () => {
        if (videoElement.readyState >= 2) {
          clearInterval(checkVideoReady);
          try {
            await detector.initialize(videoElement, handleResults);
          } catch (error) {
            console.error("Failed to initialize gesture detector:", error);
          }
        }
      }, 100);

      setTimeout(() => clearInterval(checkVideoReady), 5000);
    };

    initDetector();

    return () => {
      if (detectorRef.current) {
        detectorRef.current.stop();
        detectorRef.current = null;
      }
      if (gestureTimeoutRef.current) {
        clearTimeout(gestureTimeoutRef.current);
      }
    };
  }, [videoRef, isActive, handleResults]);

  const clearHistory = useCallback(() => {
    clearHistoryMutation.mutate();
  }, []);

  return {
    currentGesture,
    confidence,
    detectionBox,
    gestureDetected,
    history,
    clearHistory,
  };
}
