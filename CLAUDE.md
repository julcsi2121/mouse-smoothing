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
│   └── smoothing.ts        # applyEMA() — bidirectional EMA smoothing per segment
├── hooks/
│   ├── useCapture.ts       # Accumulates MousePoint[] during recording (ref-buffered)
│   ├── useProcessing.ts    # Memoized: raw points + config → Recording
│   └── useReplay.ts        # rAF animation loop, draws to Canvas
├── components/
│   ├── RecordingArea.tsx   # Capture div + recording indicator + visibility toggles
│   ├── ReplayCanvas.tsx    # Canvas overlay with Play/Stop/Reset
│   ├── Controls.tsx        # Recording buttons + config sliders
│   ├── Slider.tsx          # Reusable range slider
│   └── Toggle.tsx          # Reusable checkbox toggle
└── App.tsx                 # Wires hooks and components together
```

## Key types

```ts
MousePoint     = { readonly x, y, timeStamp }   // timeStamp = ms from recording start
Recording      = { readonly segments, smoothedSegments }  // nested readonly arrays
Config         = { readonly gapThreshold, alpha }
RecordingPhase = 'idle' | 'recording' | 'recorded'
```

## Code organization

- Pure logic lives in `utils/`; stateful logic lives in `hooks/`; rendering in `components/`
- `useProcessing` is the only place segmentation and smoothing are called — keep it that way
- Canvas drawing is entirely inside `useReplay` — components never touch `ctx` directly
- Config changes do not retroactively reprocess a finished recording (processing is memoized over `rawPoints`)
- One export per file — each component, hook, and utility gets its own file
- Keep files small and focused; if a file grows beyond a single responsibility, split it

## Styling

- Tailwind only — no separate CSS files besides `src/index.css` (which just imports Tailwind)
- Use Tailwind utility classes inline; extract repeated class strings into `const` variables (see `BUTTON_BASE` in `Controls.tsx`)
- No CSS-in-JS, CSS modules, or `style` props (except dynamic values like `backgroundColor` that can't be expressed as Tailwind classes)

## TypeScript practices

- `strict: true` is enabled — do not weaken it (`noImplicitAny`, `strictNullChecks`, etc. are all on)
- Never use `any` — prefer `unknown` with type narrowing when the type is truly unknown
- All shared types use `readonly` fields; use `readonly` array params (`readonly T[]`) in functions that don't mutate their input
- Prefer `type` over `interface` for object shapes (consistent with existing codebase)
- Use `import type` for type-only imports (enforced by `verbatimModuleSyntax`)
- Exported hooks and utility functions must have explicit return type annotations
- Use string union types (e.g. `'idle' | 'recording'`) over enums
- Use `as const satisfies T` for constant config objects to get literal narrowing + type safety
- Reuse types from `types/index.ts` — don't duplicate or inline types that already exist

## React conventions

- Components use named `export function` declarations, not `React.FC` or arrow functions
- Props types are defined as `type Props = { ... }` (or a descriptive name like `ControlProps`) co-located above the component
- Callbacks passed as props use `on` prefix (`onStart`, `onMouseMove`, `onConfigChange`)
- Wrap callbacks in `useCallback` with correct dependency arrays — don't omit deps or use `eslint-disable`
- Use `useMemo` for expensive derived data (e.g. processing pipelines); don't memo trivial values
- Use `useRef` for mutable values that shouldn't trigger re-renders (buffers, animation frame IDs, timestamps)
- Use `useEffectEvent` for stable references to functions that read reactive values but shouldn't be effect dependencies
- Prefer controlled components — state lives in the parent, children receive values + change handlers
- Conditional rendering uses `&&` guards or ternaries inline in JSX, not separate render functions
- Keep components free of business logic — delegate to hooks and utils
- Event handlers are typed explicitly (e.g. `React.MouseEvent<HTMLDivElement>`, `React.ChangeEvent<HTMLInputElement>`)
- Refs are typed with the element and `| null` (e.g. `useRef<HTMLCanvasElement | null>(null)`)
- Don't include refs in `useCallback`/`useEffect` dependency arrays — their identity is stable

## General coding guidelines

- No comments except where logic isn't self-evident; use descriptive names instead
- Prefer `for` loops over `forEach` for performance-sensitive code (animation, large arrays)
- Prefer `const` by default; use `let` only when reassignment is needed; never use `var`
- Arrow functions for inline callbacks; named `function` declarations for top-level/exported functions
- Destructure props and objects at the call site
- No default exports except `App.tsx` (Vite convention); all other modules use named exports
- Keep dependency arrays honest — ESLint react-hooks plugin enforces this
