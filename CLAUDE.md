# CLAUDE.md

## Project overview

A React application for recording mouse movements, segmenting them into continuous bursts, smoothing the coordinates with EMA, and replaying original vs. smoothed paths on a Canvas.

## Tech stack

- React 19 + TypeScript 6
- Vite 8 (build tool / dev server)
- Tailwind CSS v4 (via `@tailwindcss/vite` plugin)

## Commands

```bash
npm run dev      # Start dev server with HMR
npm run build    # Type-check then build for production
npm run lint     # ESLint
npm run preview  # Preview production build
```

## Architecture

```
src/
├── types/index.ts          # All shared types + DEFAULT_CONFIG
├── utils/
│   ├── segmentation.ts     # segmentPoints() — splits raw points on time gaps
│   └── smoothing.ts        # applyEMA() — EMA smoothing per segment
├── hooks/
│   ├── useRecordingState.ts  # State machine: idle | recording | recorded
│   ├── useRawCapture.ts      # Accumulates MousePoint[] during recording
│   ├── useProcessing.ts      # Memoized: raw points + config → Recording
│   └── useReplay.ts          # rAF animation loop, draws to Canvas
├── components/
│   ├── RecordingArea.tsx   # Capture div + recording indicator
│   ├── ReplayCanvas.tsx    # Canvas overlay with Play/Stop/Reset
│   └── Controls.tsx        # Buttons + mode toggles + config sliders
└── App.tsx                 # Wires all hooks and components together
```

## Key types

```ts
MousePoint  = { x, y, t }          // t = ms from recording start
Segment     = { points: MousePoint[] }
Recording   = { segments, smoothedSegments? }
Config      = { segmentation: { gapThreshold, minSegmentLength }, smoothing: { alpha } }
ReplayMode  = { showOriginal, showSmoothed }
```

## Conventions

- Pure logic lives in `utils/`; stateful logic lives in `hooks/`; rendering in `components/`
- `useProcessing` is the only place segmentation and smoothing are called — keep it that way
- Canvas drawing is entirely inside `useReplay` — components never touch `ctx` directly
- Config changes do not retroactively reprocess a finished recording (processing is memoized over `rawPoints`)
- Tailwind only — no separate CSS files besides `src/index.css` (which just imports Tailwind)
