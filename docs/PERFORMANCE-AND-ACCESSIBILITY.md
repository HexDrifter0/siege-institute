# Performance and Accessibility Standard

**Date:** 10 December 2026  
**Status:** Engineering target; measurements not yet collected

## Current architecture

The current website is a static client-rendered React/Vite application hosted on GitHub Pages. It has no database, analytics, authentication or server-rendered content. This keeps the initial infrastructure simple, but the growing single-page bundle and long editorial pages need continued attention.

## Core Web Vitals targets

Measure field data at the 75th percentile, separately for mobile and desktop.

| Metric | Good target | What it protects |
|---|---:|---|
| LCP | ≤ 2.5 s | Main content appears quickly |
| INP | ≤ 200 ms | Controls respond promptly |
| CLS | ≤ 0.1 | Layout remains visually stable |

Source: https://web.dev/articles/vitals

These are targets, not measured results for Siege Institute. Do not publish a performance score until a real Lighthouse/PageSpeed or field measurement has been run.

## Engineering priorities

### Initial load
- Keep the home page's critical content and CSS small.
- Split large page modules with dynamic imports when bundle size justifies it.
- Avoid adding heavy charting, animation or icon libraries for simple visualisations.
- Use system font stacks or self-host only the font weights actually used.
- Do not load third-party embeds, video players or trackers by default.
- Load below-the-fold imagery lazily and provide explicit width/height or aspect ratio.
- Prefer AVIF/WebP for original assets where supported; keep a sensible fallback.
- Avoid large background images as the only source of meaningful content.

### Interaction
- Keep search and filters local and cheap for the current small dataset.
- Debounce only if future data volumes justify it; avoid adding complexity prematurely.
- Keep expensive computation out of render paths.
- Use semantic buttons, inputs and links with clear focus states.
- Avoid blocking the main thread with large synchronous parsing or chart calculations.

### Visual stability
- Reserve image and media dimensions before loading.
- Avoid injecting banners or content above the current reading position.
- Use stable keys for lists.
- Keep headings, cards and buttons from changing dimensions after fonts load.
- Avoid layout animations that move large blocks while users are reading.

### Motion
- Motion should communicate hierarchy or state, not be required to understand content.
- Honour prefers-reduced-motion.
- Avoid continuous animation on large numbers of off-screen elements.
- Pause decorative animation when the page is hidden where practical.
- Provide non-animated states for all essential information.

### CSS and rendering
- Prefer transform and opacity for decorative motion.
- Limit large backdrop-filter surfaces, especially on mobile.
- Use content-visibility only where intrinsic sizing is stable and tested.
- Avoid expensive shadows on every nested card.
- Test on a mid-range mobile device and a slower connection, not only a desktop development machine.

## Accessibility acceptance

- WCAG 2.2 AA is the target baseline.
- All actions must be operable by keyboard.
- Focus indicators must be visible and not obscured.
- Navigation must expose current state and work at narrow viewport widths.
- Inputs need labels and useful validation.
- Colour must not be the only way to communicate status.
- Text contrast must meet WCAG AA.
- Heading order must be logical.
- Motion must respect reduced-motion preferences.
- Tables and data visualisations need text equivalents.
- Avoid autoplay audio/video and flashing effects.
- Test at 200% zoom and with a screen reader.

## Release checklist

- [ ] npm run typecheck
- [ ] npm run build
- [ ] Lighthouse mobile and desktop run recorded
- [ ] Core Web Vitals targets reviewed
- [ ] Keyboard-only pass
- [ ] Reduced-motion pass
- [ ] 320 px mobile layout pass
- [ ] 200% zoom pass
- [ ] Broken links and missing assets checked
- [ ] No unexpected third-party requests
- [ ] No secrets or private data in the client bundle

## Current limitation

No Lighthouse or field Core Web Vitals measurement has been completed in this release. The site should be described as performance-conscious, not as “fast”, “optimised” or Core Web Vitals compliant until measured.
