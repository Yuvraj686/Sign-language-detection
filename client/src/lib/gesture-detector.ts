import { Hands, Results } from "@mediapipe/hands";
import { Camera } from "@mediapipe/camera_utils";

export interface GestureResult {
  gesture: string;
  confidence: number;
}

export interface DetectionBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export class GestureDetector {
  private hands: Hands | null = null;
  private camera: Camera | null = null;
  private onResultsCallback: ((result: GestureResult | null, box: DetectionBox | null) => void) | null = null;
  private videoElement: HTMLVideoElement | null = null;

  async initialize(videoElement: HTMLVideoElement, onResults: (result: GestureResult | null, box: DetectionBox | null) => void) {
    this.videoElement = videoElement;
    this.onResultsCallback = onResults;

    this.hands = new Hands({
      locateFile: (file) => {
        return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
      }
    });

    this.hands.setOptions({
      maxNumHands: 1,
      modelComplexity: 1,
      minDetectionConfidence: 0.7,
      minTrackingConfidence: 0.5
    });

    this.hands.onResults(this.processResults.bind(this));

    if (videoElement.srcObject) {
      this.camera = new Camera(videoElement, {
        onFrame: async () => {
          if (this.hands && videoElement) {
            await this.hands.send({ image: videoElement });
          }
        },
        width: 1280,
        height: 720
      });
      await this.camera.start();
    }
  }

  private processResults(results: Results) {
    if (!results.multiHandLandmarks || results.multiHandLandmarks.length === 0) {
      this.onResultsCallback?.(null, null);
      return;
    }

    const landmarks = results.multiHandLandmarks[0];
    const handedness = results.multiHandedness?.[0]?.label || "Right";

    const minX = Math.min(...landmarks.map(l => l.x));
    const maxX = Math.max(...landmarks.map(l => l.x));
    const minY = Math.min(...landmarks.map(l => l.y));
    const maxY = Math.max(...landmarks.map(l => l.y));

    const videoWidth = this.videoElement?.videoWidth || 1280;
    const videoHeight = this.videoElement?.videoHeight || 720;

    const box: DetectionBox = {
      x: minX * videoWidth,
      y: minY * videoHeight,
      width: (maxX - minX) * videoWidth,
      height: (maxY - minY) * videoHeight,
    };

    const gesture = this.recognizeGesture(landmarks, handedness);
    
    if (gesture) {
      this.onResultsCallback?.(gesture, box);
    } else {
      this.onResultsCallback?.(null, box);
    }
  }

  private recognizeGesture(landmarks: any[], handedness: string): GestureResult | null {
    const thumb = landmarks[4];
    const indexFinger = landmarks[8];
    const middleFinger = landmarks[12];
    const ringFinger = landmarks[16];
    const pinky = landmarks[20];

    const thumbTip = landmarks[4];
    const indexTip = landmarks[8];
    const middleTip = landmarks[12];
    const ringTip = landmarks[16];
    const pinkyTip = landmarks[20];

    const indexMCP = landmarks[5];
    const middleMCP = landmarks[9];
    const ringMCP = landmarks[13];
    const pinkyMCP = landmarks[17];
    const wrist = landmarks[0];

    const gestures: { name: string; check: () => boolean; confidence: number }[] = [
      {
        name: "Hello",
        check: () => {
          const allFingersUp = 
            indexTip.y < indexMCP.y &&
            middleTip.y < middleMCP.y &&
            ringTip.y < ringMCP.y &&
            pinkyTip.y < pinkyMCP.y;
          
          const palmFacingForward = Math.abs(thumbTip.x - pinkyTip.x) > 0.15;
          
          return allFingersUp && palmFacingForward;
        },
        confidence: 85
      },
      {
        name: "Peace",
        check: () => {
          const indexUp = indexTip.y < indexMCP.y;
          const middleUp = middleTip.y < middleMCP.y;
          const ringDown = ringTip.y > ringMCP.y;
          const pinkyDown = pinkyTip.y > pinkyMCP.y;
          
          const indexMiddleSplit = Math.abs(indexTip.x - middleTip.x) > 0.05;
          
          return indexUp && middleUp && ringDown && pinkyDown && indexMiddleSplit;
        },
        confidence: 88
      },
      {
        name: "Thumbs Up",
        check: () => {
          const thumbUp = thumbTip.y < wrist.y;
          const otherFingersDown = 
            indexTip.y > indexMCP.y &&
            middleTip.y > middleMCP.y &&
            ringTip.y > ringMCP.y &&
            pinkyTip.y > pinkyMCP.y;
          
          return thumbUp && otherFingersDown;
        },
        confidence: 90
      },
      {
        name: "OK",
        check: () => {
          const thumbIndexTouch = Math.hypot(thumbTip.x - indexTip.x, thumbTip.y - indexTip.y) < 0.05;
          
          const otherFingersUp = 
            middleTip.y < middleMCP.y &&
            ringTip.y < ringMCP.y &&
            pinkyTip.y < pinkyMCP.y;
          
          return thumbIndexTouch && otherFingersUp;
        },
        confidence: 87
      },
      {
        name: "Point",
        check: () => {
          const indexUp = indexTip.y < indexMCP.y;
          const otherFingersDown = 
            middleTip.y > middleMCP.y &&
            ringTip.y > ringMCP.y &&
            pinkyTip.y > pinkyMCP.y;
          
          return indexUp && otherFingersDown;
        },
        confidence: 82
      },
      {
        name: "Fist",
        check: () => {
          const allFingersDown = 
            indexTip.y > indexMCP.y &&
            middleTip.y > middleMCP.y &&
            ringTip.y > ringMCP.y &&
            pinkyTip.y > pinkyMCP.y;
          
          return allFingersDown;
        },
        confidence: 80
      },
      {
        name: "Love",
        check: () => {
          const indexUp = indexTip.y < indexMCP.y;
          const pinkyUp = pinkyTip.y < pinkyMCP.y;
          const middleDown = middleTip.y > middleMCP.y;
          const ringDown = ringTip.y > ringMCP.y;
          const thumbOut = Math.abs(thumbTip.x - indexMCP.x) > 0.1;
          
          return indexUp && pinkyUp && middleDown && ringDown && thumbOut;
        },
        confidence: 86
      }
    ];

    for (const gesture of gestures) {
      if (gesture.check()) {
        return {
          gesture: gesture.name,
          confidence: gesture.confidence
        };
      }
    }

    return null;
  }

  stop() {
    if (this.camera) {
      this.camera.stop();
      this.camera = null;
    }
    if (this.hands) {
      this.hands.close();
      this.hands = null;
    }
  }
}
