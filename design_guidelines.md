# Design Guidelines: Sign Language Gesture Detection App

## Design Approach: Material Design + Accessibility-First

**Rationale**: This is a utility-focused accessibility tool where clarity, real-time feedback, and cross-device functionality are paramount. Material Design provides excellent patterns for camera interfaces, clear visual feedback, and responsive layouts.

## Core Design Elements

### A. Color Palette

**Dark Mode (Primary)**
- Background: 220 15% 12% (deep blue-gray)
- Surface: 220 15% 18% (elevated surfaces)
- Primary: 210 100% 60% (bright blue for active states)
- Success: 142 76% 45% (green for detected gestures)
- Text Primary: 0 0% 98%
- Text Secondary: 220 10% 70%

**Light Mode**
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary: 210 100% 50%
- Success: 142 71% 38%
- Text Primary: 220 15% 12%
- Text Secondary: 220 10% 40%

### B. Typography

**Fonts**: Inter (primary), JetBrains Mono (detected text output)

- Hero/Title: 700 weight, 2.5rem (mobile) / 4rem (desktop)
- Detection Results: 600 weight, 1.5rem / 2rem (monospace for clarity)
- UI Labels: 500 weight, 0.875rem
- Body: 400 weight, 1rem
- Helper Text: 400 weight, 0.875rem

### C. Layout System

**Spacing Units**: Tailwind 2, 4, 6, 8, 12, 16 (p-2, m-4, gap-6, py-8, space-y-12, max-w-7xl)

**Responsive Breakpoints**:
- Mobile: Single column, full-width camera
- Desktop: Two-column split (camera left, results right)

### D. Component Library

**Camera Interface**
- Full-width video feed with 16:9 aspect ratio on desktop, 4:3 on mobile
- Overlay: Semi-transparent detection box showing hand tracking bounds
- Corner indicators (green) when gesture detected
- Status badge: "Camera Active" / "Detecting..." / "Gesture Recognized"

**Detection Results Panel**
- Large text display showing translated words
- Confidence indicator (progress bar or percentage)
- History list: Recent 5-10 detected gestures with timestamps
- Clear/Reset button

**Control Bar**
- Start/Stop Camera (primary action button)
- Switch Camera (front/back on mobile)
- Settings toggle (detection sensitivity, language options)
- Info/Help icon

**Feedback States**
- Idle: Neutral blue tones
- Detecting: Pulsing blue glow on camera border
- Success: Brief green flash + haptic feedback (mobile)
- Error: Red border + error message

**Navigation**
- Simple header: Logo/Title, Settings icon, About/Help
- Footer: Attribution, Privacy note, Accessibility info

### E. Key Features Layout

**Desktop Layout**
- Header: 64px height
- Main content: Grid (60% camera, 40% results panel)
- Camera section: Centered with max-width constraints
- Results panel: Sticky positioning, scrollable history

**Mobile Layout**
- Header: 56px height
- Camera: Full width, top half of viewport
- Results: Bottom sheet/drawer that expands
- Swipe gesture to view full history

**Accessibility Enhancements**
- High contrast mode toggle
- Large touch targets (min 44px)
- Screen reader announcements for detected gestures
- Keyboard navigation for all controls
- Focus indicators (2px blue outline)

### Images

**Hero Section**: Feature a diverse person using sign language with confident, well-lit composition. Image should show hands clearly mid-gesture against clean background. Position: Hero background with gradient overlay (220 15% 12% to transparent) for text legibility.

**How It Works Section**: 3-step visual guide showing: 1) Camera activation icon, 2) Hand gesture illustration, 3) Text translation result. Style: Simple line illustrations with primary blue accent color.

No large hero image - prioritize immediate access to the camera functionality. Landing view should show quick demo animation or sample detection in action.

### Animations

**Essential Only**:
- Camera border pulse during active detection (1.5s loop)
- Slide-in animation for new detected words (300ms)
- Success checkmark animation (500ms)
- Smooth camera permission modal fade (200ms)

Avoid: Decorative parallax, scroll-triggered effects, or page transitions

### Special Considerations

**Performance**: Optimize for real-time video processing - minimize DOM updates during active detection
**Privacy**: Clear indicator when camera is active, easy disable controls
**Progressive Enhancement**: Core functionality works without JavaScript for static info pages
**Offline Support**: Cache critical UI assets, show meaningful offline state