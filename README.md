# Screen Canvas

Draw on your screen with your fingers using your camera. No stylus, no touch screen — just your hand.

## Features

- **Finger drawing** — Move your index finger in front of the camera to draw freehand strokes
- **Geometric shapes** — Switch to line, rectangle, circle, or triangle mode; show your finger to set the start point, move to size the shape, lift to place it
- **Color picker** — 8 preset colors + a custom color input; selection shown with a live ring indicator
- **Voice commands** — Speak to switch shapes, draw shapes automatically, or change color without touching the UI
- **Export** — Capture the current frame (camera + drawing) as a PNG
- **Clear** — Wipe the canvas and start fresh

## Voice Commands

| Say | Action |
|-----|--------|
| `"draw rectangle"` / `"make a circle"` | Draws that shape centred on screen |
| `"rectangle"` / `"circle"` / `"triangle"` / `"line"` / `"freehand"` | Switches drawing mode |
| `"red"` / `"blue"` / `"green"` / `"yellow"` / `"orange"` / `"purple"` / `"pink"` / `"white"` | Changes draw color |

Action trigger words: *draw, make, create, add, place, put*. Articles (*a, an, the*) between the action and shape are ignored.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| UI | React 19 + Tailwind CSS 4 |
| Hand tracking | MediaPipe Hands (WASM via CDN) |
| State management | Zustand 5 |
| Voice input | Web Speech API (browser built-in) |
| Language | TypeScript 5 |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and grant camera permission. Wait ~3 seconds for the hand tracking model to download, then move your index finger to draw.

## How It Works

1. The browser opens the front-facing camera and displays it mirrored (like a selfie)
2. MediaPipe Hands runs in real time and detects the index fingertip (landmark #8)
3. **Freehand mode** — lines are drawn between consecutive fingertip positions
4. **Shape modes** — fingertip appearance sets the start point; a dashed preview updates as you move; lifting your hand commits the shape
5. Voice recognition listens continuously and parses transcripts for shape, color, or draw commands
6. Export composites the mirrored video frame and drawing canvas into a single PNG

## Project Structure

```
src/
  app/
    layout.tsx          # Root layout, fonts, metadata
    page.tsx            # Entry point
  components/
    FingerCanvas.tsx    # Main canvas + camera + MediaPipe orchestration
    ColorPanel.tsx      # Floating color picker (reads/writes Zustand store)
    ShapePanel.tsx      # Floating shape selector (reads/writes Zustand store)
  store/
    canvasStore.ts      # Zustand store: drawColor, drawMode, isListening, voiceToast
```

## Browser Support

Requires a browser with:
- `getUserMedia` (camera access)
- `SpeechRecognition` / `webkitSpeechRecognition` for voice (Chrome / Edge; Firefox not supported for voice)
- WebAssembly (for MediaPipe)

Voice commands work best in Chrome.
