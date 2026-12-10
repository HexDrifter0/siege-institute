# Siege Institute

> Working title. Name, identity and public positioning remain provisional.

An independent Rainbow Six Siege institution connecting **Academy, Research and Competitive Development**.

**Working philosophy:** Understand the game. Control the outcome.

## Mission

Build an international environment where structured education, rigorous research and competitive practice reinforce one another. Research informs education; education develops players; competitive practice tests and improves the research.

## Institutional architecture

- **THE INSTITUTE** — governance, standards and direction
- **ACADEMY** — curriculum and player development
- **RESEARCH** — mechanics, maps, operators, tactics and professional analysis
- **COMPETITIVE** — players, teams, coaching, scouting and performance
- **ARCHIVE** — versioned knowledge and reference material
- **NETWORK** — future community and collaboration

## Current build

This repository contains a React + TypeScript + Vite static prototype with Academy lessons, a 27-map catalogue, public PC player-setting snapshots, research records, Archive templates, local practice tools, institutional documentation, CI validation and a GitHub Actions Pages deployment workflow.

- **Live site:** https://hexdrifter0.github.io/siege-institute/
- **Repository:** https://github.com/HexDrifter0/siege-institute
- **Deployment:** GitHub Actions builds the Vite application and publishes the generated `dist/` directory.

### Run locally

```bash
npm install
npm run dev
```

Production validation:

```bash
npm run typecheck
npm run build
npm run preview
```

## Current limitations

This is a foundation build, not a finished institution or production service. It has no connected backend, accounts, CMS, live game data, authentication, payment processing, analytics, tracking, moderation system or community features. Sample research and archive records are illustrative templates, not verified live-game guidance.

A separate Supabase project is planned. The database architecture is documented, but no Siege Institute database has been created or connected yet.

## Knowledge standard

Every substantive knowledge entry should identify document ID, author, reviewer, game version/season, platform, publication and review dates, sources, evidence classification and limitations.

- **Verified** — reliable primary sources, repeatable testing or clear in-game evidence.
- **Observed** — documented in matches or controlled observation, not established as universal.
- **Experimental** — hypothesis or emerging technique requiring validation.

## Project documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Product scope](docs/PRODUCT-SCOPE.md)
- [Curriculum map](docs/CURRICULUM-MAP.md)
- [Research protocol](docs/RESEARCH-PROTOCOL.md)
- [Rainbow Six Siege intelligence brief — December 2026](docs/INTELLIGENCE-BRIEF-2026-12.md)
- [Database architecture](docs/DATABASE-ARCHITECTURE.md)
- [Legal and trust checklist](docs/LEGAL-AND-TRUST-CHECKLIST.md)
- [Data and privacy map](docs/DATA-AND-PRIVACY-MAP.md)
- [Threat model](docs/THREAT-MODEL.md)
- [Competitive handbook](docs/COMPETITIVE-HANDBOOK.md)
- [Brand direction](docs/BRAND-DIRECTION.md)
- [Content taxonomy](docs/CONTENT-TAXONOMY.md)\n- [Product roadmap](docs/PRODUCT-ROADMAP.md)\n- [Performance and accessibility standard](docs/PERFORMANCE-AND-ACCESSIBILITY.md)\n- [Academy curriculum](docs/ACADEMY-CURRICULUM.md)\n- [Map library register](docs/MAP-LIBRARY-REGISTER.md)\n- [Map dossiers — Foundation notes](docs/MAP-DOSSIERS-FOUNDATION.md)\n- [Public player settings dataset](docs/PLAYER-SETTINGS-DATASET.md)\n- [Content operations](docs/CONTENT-OPERATIONS.md)\n- [Release QA checklist](docs/RELEASE-QA-CHECKLIST.md)

## Independence and intellectual property

This is an independent fan/educational project and is not affiliated with, endorsed by or sponsored by Ubisoft Entertainment. Rainbow Six Siege and related marks belong to their respective owners. Do not commit game assets, logos, screenshots, music, leaked material or third-party content without verifying rights and permissions.

## Licensing notice

A GNU Affero General Public License v3.0 `LICENSE` file is already present in this repository. Do not assume that it applies only to source code: the repository's licensing scope and the treatment of educational publications, research, brand assets and third-party material must be explicitly reviewed before public distribution. No new licence grant is implied for third-party works or trademarks.

## Project status

**Foundation 0.2 — institutional model, static prototype and governance baseline.** The current build is a starting point for the full platform, not a claim that every planned service is operational.
