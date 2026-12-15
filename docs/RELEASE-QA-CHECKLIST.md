# Release QA Checklist — Foundation 0.2

This checklist defines what must be tested before calling a release production-ready. A checked build pipeline does not replace browser, device or accessibility testing.

## Automated checks

- [ ] GitHub Actions CI passes on the exact release commit.
- [ ] TypeScript strict typecheck passes.
- [ ] Vite production build passes.
- [ ] Dependency audit has no unreviewed high/critical issue.
- [ ] No secrets, tokens, private notes or credentials are present in the repository or client bundle.

## Navigation and content

- [ ] Workspace histories stop at 500 records, expose JSON export, and never silently discard existing entries.

- [ ] All nine navigation destinations open.
- [ ] Sidebar and mobile navigation work at 320 px, 390 px, tablet and desktop widths.
- [ ] Language toggle changes the intended labels and page title; untranslated content is not falsely represented as fully translated.
- [ ] Search filters the intended dataset and empty states are understandable.
- [ ] Map selection updates the selected dossier.
- [ ] Map playlist labels are visibly historical where applicable.
- [ ] Player profiles show source type and date.
- [ ] Unknown values remain unknown; null multipliers are not calculated.
- [ ] Player comparison updates both sides correctly.
- [ ] Sensitivity calculator handles invalid, empty and boundary values.
- [ ] Session builder allows selecting and removing blocks.
- [ ] Print view is legible and does not include irrelevant navigation.

## Accuracy and trust

- [ ] Bank information reflects the Y11S4 update or is visibly marked for revalidation.
- [ ] Older map tactics are not labelled as current meta.
- [ ] Pro settings include source links and last-checked dates.
- [ ] Summary-list settings are distinguished from individual player pages.
- [ ] No PC values are presented as controller settings.
- [ ] Research records distinguish Verified, Observed and Experimental.
- [ ] Illustrative UI graphics are not presented as live match statistics.
- [ ] Ubisoft independence disclaimer is visible.

## Accessibility

- [ ] Skip link works.
- [ ] All interactive controls are keyboard accessible.
- [ ] Focus is visible.
- [ ] Reduced-motion preference is respected, including navigation transitions.
- [ ] Heading structure is logical.
- [ ] Inputs have accessible labels.
- [ ] Contrast is checked against WCAG 2.2 AA.
- [ ] Screen reader pass completed.
- [ ] 200% zoom does not hide content or controls.

## Performance

- [ ] Lighthouse mobile run saved with commit and date.
- [ ] Lighthouse desktop run saved with commit and date.
- [ ] LCP ≤ 2.5 s at the 75th percentile target.
- [ ] INP ≤ 200 ms at the 75th percentile target.
- [ ] CLS ≤ 0.1 at the 75th percentile target.
- [ ] No unnecessary third-party requests.
- [ ] Main content remains usable on a slow mobile connection.
- [ ] Long pages do not cause excessive layout or animation work.

## Current release note

The GitHub CI workflow validates typecheck and production build. Manual browser, Lighthouse, screen-reader and device testing have not yet been completed or recorded. Do not mark those checks complete without evidence.


## Launch feature flags and security boundary

Feature flags are a **presentation and release-management control only**. They remove navigation entries, route users to the “Coming soon” page and hide selected controls in the client bundle. They are not authorization, access control or a security boundary: a user can inspect or modify client-side code and requests.

The real protection for private data must remain enforced by Supabase Row Level Security (RLS), including the owner-scoped policies on `user_workspace` and the rank-submission / rank-review tables. Keep RLS enabled and test it independently; never rely on a disabled UI flag or a client-side session check to protect workspace data or rank evidence.

### Enabling sections in the GitHub Pages build

The deploy workflow passes the following GitHub Actions **repository Variables** to the Vite build job (Settings → Secrets and variables → Actions → Variables). Set a variable to the exact lowercase string `true` to enable it. Leave it unset or set it to any other value to keep the feature disabled. These are build-time values; changing them requires a new Pages build/deployment.

| Variable | Enables |
| --- | --- |
| `VITE_FLAG_SCOUTING` | Scouting section and its navigation entry |
| `VITE_FLAG_RANK_FEATURES` | Rank-related features, including the VOD Studio route when combined with team tools |
| `VITE_FLAG_TEAM_TOOLS` | Operations, Team Hub, Tactical Lab, Utility Lab and Match Preparation |
| `VITE_FLAG_RANK_UPLOAD` | Rank-evidence upload control (independent additional gate) |
| `VITE_FLAG_COMPETITIVE` | Competitive, Competition Centre and Intelligence Hub sections |

For the public launch, keep all five variables unset/disabled unless a section has completed its release review. With no variables configured, the corresponding routes show “Coming soon”. Enabling a UI flag does not grant database permissions or bypass RLS.
