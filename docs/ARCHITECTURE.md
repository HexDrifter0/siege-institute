# Technical Architecture

**Status:** Prototype baseline 0.1

## Current stack
- Vite, React and TypeScript
- Responsive CSS design system
- Static local sample data

## Current boundaries
The prototype is a client-rendered static application. Navigation, language switching, search and evidence filters run locally. There is no backend, authentication, user profile, content management system, payment flow, analytics or tracking.

## Logical domains
- Presentation: responsive public website and accessible navigation.
- Academy: curriculum, learning paths, lesson metadata and future assessment.
- Research: research records, methods, evidence and review status.
- Archive: versioned reference records for maps, operators, mechanics and strategies.
- Competitive: player development, team preparation, coaching and analysis workflows.
- Governance: editorial policy, privacy, safety, legal review and institutional standards.

## Future backend decision gate
Do not select infrastructure until requirements are known. Any future backend must define data ownership, retention, authentication, editorial roles, audit trail, backups, rate limits, privacy workflows, secrets management and incident response.

## Engineering standards
Strict TypeScript; reusable components; no secrets in client bundles; semantic HTML; keyboard interaction; no third-party trackers by default; automated typecheck and production build in CI.
