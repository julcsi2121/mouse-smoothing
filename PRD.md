# PRD — Mouse Smoothing

## Overview

A browser-based tool for recording mouse movements, visualising the raw path, and comparing it against a smoothed version. Intended for exploring and tuning path-smoothing algorithms interactively.

## Goals

- Make it easy to record a short burst of mouse movement and immediately see how smoothing affects it
- Allow side-by-side comparison of original and smoothed paths
- Keep all configuration visible and adjustable in real time

## Non-goals

- Multi-user or server-side storage — recordings exist only in the current browser session
- Touch / stylus input — mouse only for now
- Exporting recordings

---

## Features

### 1. Recording

- A clearly bounded capture area where mouse movements are recorded
- User starts recording with a **Record** button; stops with a **Stop** button
- Each captured point stores `{ x, y, t }` where `t` is milliseconds elapsed since recording started
- Visual indicator (pulsing dot) while recording is active

### 2. Segmentation

- After recording, the raw point stream is split into **segments** — contiguous bursts of movement
- A new segment begins when the gap between two consecutive points exceeds a configurable **gap threshold** (default 100 ms)
- Segments shorter than a configurable **minimum length** are discarded
- Gaps between segments are not connected in the replay visualisation

### 3. Smoothing

- Algorithm: **Exponential Moving Average (EMA)**
  - `smoothed[0] = points[0]`
  - `smoothed[i].x = α · points[i].x + (1−α) · smoothed[i−1].x`
  - `smoothed[i].y = α · points[i].y + (1−α) · smoothed[i−1].y`
  - Timestamps are preserved from the original points
- Smoothing is applied per segment after recording stops
- `α` (alpha) is configurable: lower values produce smoother paths, higher values stay closer to the original

### 4. Replay

- After recording stops, an animated Canvas replay plays back the paths at their original speed
- Three display modes selectable via toggles:
  - **Original** — blue path
  - **Smoothed** — orange path
  - **Both** — both paths simultaneously
- Controls: **Play**, **Stop**, **Reset**
- Toggling display modes mid-replay or after finishing immediately redraws

### 5. Configuration

All parameters are adjustable via sliders in the controls panel:

| Parameter | Default | Range | Effect |
|---|---|---|---|
| Gap threshold | 100 ms | 50–500 ms | Smaller → more segments; larger → fewer |
| Min segment length | 2 pts | 2–20 pts | Discards very short segments |
| EMA alpha (α) | 0.30 | 0.05–1.0 | Lower → smoother; 1.0 → no change |

Config changes take effect on the next recording. They do not reprocess a completed recording.

---

## User flow

```
[idle]
  → click Record
[recording] — move mouse in capture area
  → click Stop
[recorded] — replay available, mode toggles visible
  → click New Recording → back to [idle]
```

---

## Technical constraints

- All state is in-memory; a page refresh clears recordings
- Canvas rendering via `requestAnimationFrame`; no SVG
- No external charting or animation libraries
