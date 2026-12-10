# Product Scope and Functional Blueprint

**Status:** Foundation specification 0.1. This is a target architecture, not a claim that every feature is implemented.

## Product objective

Provide one coherent platform for learning, researching and developing competitively in Rainbow Six Siege. The public website is the institutional front door; deeper capabilities can be introduced as separate modules when governance and resources are ready.

## Audiences

- New players who need a reliable learning sequence.
- Developing players seeking structured improvement.
- High-level players and teams refining competitive performance.
- Coaches and analysts who need repeatable review tools.
- Researchers and contributors maintaining versioned knowledge.
- Community members seeking trustworthy reference material.

## Primary journeys

### Learner
Discover a learning path → understand prerequisites → study a lesson → complete a practice task → review performance → progress to the next competency.

### Researcher
Define a question → record environment and version → test or observe → classify evidence → submit for review → publish → revise after patches.

### Player or team
Define goals → establish roles and systems → prepare for practice or match → collect observations → review VOD → assign improvement actions → reassess.

### Reader
Search the Archive → filter by topic, version, platform and evidence → inspect sources and revision history → report an error.

## Target modules

| Module | Future capabilities |
|---|---|
| Public institution | Mission, divisions, news, standards, contact |
| Academy | Curriculum, lessons, learning paths, assessment, progress |
| Research | Protocols, publications, experiments, evidence review |
| Archive | Search, filters, map/operator/mechanic/strategy dossiers, version history |
| Competitive | Player development, team playbooks, coaching and VOD review |
| Network | Community, events, contributions, moderation and appeals |
| Governance | Editorial workflow, roles, privacy controls, audit trail |

## Functional requirements

- Spanish and English localisation from the content model, not just translated navigation.
- Search and filters that can narrow by division, topic, version, platform, evidence and publication status.
- Every published research item exposes author, reviewer, version, platform, sources and limitations.
- Every article has a visible update date and correction path.
- Keyboard-accessible navigation, semantic structure and responsive layouts.
- Clear separation between public material and any future private participant data.
- No user accounts, uploads, payments, tracking or community messaging until separately designed and reviewed.

## Non-functional requirements

- Accessibility target: WCAG 2.2 AA as a design goal, subject to audit.
- Security: least privilege, dependency hygiene, secret management and documented incident response.
- Privacy: data minimisation and privacy-by-design.
- Reliability: backups and recovery plan for any future persistent data.
- Maintainability: typed domain models, tests, documented editorial workflows and versioned content.
- Performance: optimise assets, minimise client JavaScript and measure real-user performance only with a reviewed privacy approach.

## Explicit non-goals for the foundation build

No live game API integration, player telemetry collection, anti-cheat interaction, account linking, matchmaking, automated rank claims, paid coaching, subscription system, public forum or tournament operations.

## Acceptance criteria for a public MVP

- All core navigation and primary journeys work on mobile and desktop.
- All public content is original or properly licensed, sourced and reviewed.
- Search and filters return accurate results with empty states.
- Language selector translates the entire interface and all curated content.
- No unnecessary network calls, trackers or personal-data collection.
- Accessibility and security checks are documented.
- Legal and safeguarding review matches the actual operating model.
