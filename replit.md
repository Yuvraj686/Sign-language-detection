# SignSpeak - Real-time Sign Language Detection

## Overview
SignSpeak is a web application that provides real-time sign language gesture detection and translation. It uses the device camera to detect American Sign Language (ASL) gestures and translates them into English words instantly. The application is designed to work seamlessly on both desktop and mobile devices.

## Purpose
- Enable real-time ASL gesture recognition using browser-based machine learning
- Provide an accessible, privacy-focused tool for sign language translation
- Bridge communication gaps through technology
- Offer an educational tool for learning sign language

## Current State
**Phase 1 (In Progress)**: Frontend components and UI complete
- Complete camera interface with status indicators
- Detection results panel with confidence scores
- Gesture history tracking
- Responsive design for mobile and desktop
- Dark/light theme support
- Privacy-focused design (all processing local)

**Phase 2 (Pending)**: Backend integration with ML models
**Phase 3 (Pending)**: Full integration and testing

## Recent Changes
- 2025-10-21: Initial project setup and schema definition
- 2025-10-21: Complete frontend UI implementation with camera view, detection results, and controls
- 2025-10-21: Added theme provider for dark/light mode support

## Project Architecture

### Technology Stack
- **Frontend**: React + TypeScript, Tailwind CSS, Shadcn UI
- **ML Framework**: TensorFlow.js / MediaPipe (to be integrated)
- **Backend**: Express.js (minimal, for history persistence)
- **Storage**: In-memory storage for gesture history

### Key Features
1. **Camera Interface**
   - Real-time video feed from device camera
   - Visual detection box overlay
   - Status indicators (Active, Detecting, Gesture Recognized)
   - Camera permission handling

2. **Gesture Detection**
   - Hand landmark detection
   - ASL gesture classification
   - Confidence scoring
   - Real-time feedback

3. **Results Display**
   - Current gesture translation
   - Confidence percentage with progress bar
   - Scrollable history of recent detections
   - Timestamp for each detection

4. **Controls**
   - Start/Stop camera
   - Clear history
   - Help/Info dialog
   - Theme toggle

### File Structure
```
client/
  src/
    components/
      camera-view.tsx - Video feed with detection overlay
      detection-results.tsx - Translation display and history
      control-panel.tsx - Camera controls and help
      theme-provider.tsx - Dark/light mode management
      theme-toggle.tsx - Theme switcher button
    pages/
      home.tsx - Main application page
shared/
  schema.ts - TypeScript types and data models
```

## Design System
Following Material Design + Accessibility-First approach:
- **Colors**: Blue primary (#3b82f6 light, #60a5fa dark), Green success (#22c55e)
- **Typography**: Inter (UI), JetBrains Mono (gesture output)
- **Spacing**: Consistent 4px grid (2, 4, 6, 8, 12, 16)
- **Responsive**: Mobile-first, breakpoint at 1024px

## User Preferences
- Default theme: Dark mode
- Privacy-focused: All processing happens locally in browser
- Accessibility: High contrast mode, large touch targets (44px min), screen reader support

## Next Steps
1. Install and integrate TensorFlow.js or MediaPipe Hands
2. Implement gesture recognition model
3. Connect camera feed to ML pipeline
4. Add real-time gesture detection logic
5. Test on multiple devices and browsers
6. Optimize performance for mobile
