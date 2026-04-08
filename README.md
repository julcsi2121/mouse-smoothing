# Mouse Smoothing

A React application for recording mouse movements, segmenting them into continuous bursts, smoothing the coordinates with exponential moving average (EMA), and replaying original vs. smoothed paths side-by-side on a Canvas.

## Tech stack

- React 19 + TypeScript 6
- Vite 8 (build tool / dev server)
- Tailwind CSS v4

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, press **Record**, move your mouse in the capture area, then press **Stop** to see the original and smoothed paths.

## Scripts

| Command             | Description                        |
| ------------------- | ---------------------------------- |
| `npm run dev`       | Start dev server with HMR          |
| `npm run build`     | Type-check then build for production |
| `npm run lint`      | Run ESLint                         |
| `npm run preview`   | Preview production build locally   |

## How it works

1. **Capture** — raw `{ x, y, timeStamp }` points are collected during recording via `mousemove` events.
2. **Segment** — points are split into continuous bursts wherever the time gap between consecutive points exceeds a configurable threshold.
3. **Smooth** — each segment is smoothed with a bidirectional EMA (forward + backward pass, averaged) to reduce jitter while preserving start/end positions.
4. **Replay** — both the original and smoothed paths are drawn on a `<canvas>` using `requestAnimationFrame`, synchronized to the original timestamps.

## Configuration

Two parameters can be adjusted via the UI sliders:

- **Gap threshold** (ms) — minimum time gap that starts a new segment (default: 100 ms)
- **EMA alpha** — smoothing factor between 0 and 1; lower values produce smoother curves (default: 0.3)

## Project structure

```
src/
├── types/index.ts          # Shared types (MousePoint, Recording, Config) + defaults
├── utils/
│   ├── segmentation.ts     # segmentPoints() — splits raw points on time gaps
│   └── smoothing.ts        # applyEMA() — bidirectional EMA smoothing per segment
├── hooks/
│   ├── useCapture.ts       # Accumulates MousePoint[] during recording (ref-buffered)
│   ├── useProcessing.ts    # Memoized pipeline: raw points + config → Recording
│   └── useReplay.ts        # rAF animation loop, draws to Canvas
├── components/
│   ├── RecordingArea.tsx   # Capture area + recording indicator + visibility toggles
│   ├── ReplayCanvas.tsx    # Canvas overlay with Play/Stop/Reset
│   ├── Controls.tsx        # Recording buttons + config sliders
│   ├── Slider.tsx          # Reusable range slider
│   └── Toggle.tsx          # Reusable checkbox toggle
└── App.tsx                 # Wires hooks and components together
```
