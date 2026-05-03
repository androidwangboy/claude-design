# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Is

A design prototype repository for an **AI-powered Clinical Nursing Documentation System** (AI 临床护理文书系统). These are high-fidelity interactive UI mockups, not production applications. There are no tests, linter, build step, or CI pipeline.

## Project Structure

There are three independent design iterations, each self-contained:

- **`ai-nursing-system/`** — The primary active version. Modular dark-theme prototype (teal `#00C9A7` + purple `#7c5cfc` accents). Components split across `src/` subdirectories.
- **`ai-nursing-documentation-2036/`** — Futuristic "2036" concept. Single monolithic HTML file. Blue gradient dark theme.
- **`warm-nursing/`** — "慧护" warm-technology variant. Single monolithic HTML file. Warm earth tones with CSS custom properties and Google Fonts (DM Sans, Source Sans 3, JetBrains Mono).

**`src/`** (root level) contains newer ES-module-syntax components (`import`/`export`) — these are not yet wired into any HTML entry point and represent an in-progress refactor toward a build-tool workflow.

## Tech Stack (No Build Step)

All prototypes run client-side with no build tool:

- React 18.3.1 loaded from unpkg CDN
- Babel Standalone 7.29.0 (in-browser JSX transpilation via `<script type="text/babel">`)
- To run any prototype: open its `index.html` directly in a browser or serve with any static file server

## Component Architecture

In `ai-nursing-system/`, components are IIFE modules that register themselves on `window`:

```js
// Each file does:
(function(){
  function MyComponent(props) { /* ... */ }
  Object.assign(window, { MyComponent: MyComponent });
})();
```

Load order matters — `index.html` loads primitives first, then sidebar, then pages, then `app.jsx` last (which consumes everything via `window.*`).

**Design tokens** are centralized in `ai-nursing-system/src/primitives.jsx` — the `designTokens` object and shorthand aliases `c` (colors), `r` (radii), `s` (spacing). All UI primitives (`Badge`, `Card`, `Button`, `Sparkline`, `Avatar`, `Section`, `Timeline`, etc.) live here.

## Language and Domain

All UI text is in **Chinese (zh-CN)**. The domain is hospital nursing workflows: patient dashboards, vital signs monitoring, AI-assisted clinical documentation, nurse shift handoff, and care records.

## Conventions

- Inline styles only — no CSS modules, styled-components, or external stylesheets beyond the base reset in `index.html`
- React hooks (`useState`, `useEffect`) used throughout; no class components
- Icons are inline SVG or Unicode symbols, not an icon library
- Mock data is embedded directly in component files
- When adding pages to `ai-nursing-system/`, create a file under `src/pages/`, register it on `window`, and add a `<script>` tag in `index.html` before `app.jsx`
