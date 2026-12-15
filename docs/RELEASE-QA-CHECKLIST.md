# Release QA Checklist — Foundation 0.3

This checklist defines what must be tested before calling a release production-ready. A checked build pipeline does not replace browser, device or accessibility testing.

## Automated checks

- [ ] GitHub Actions CI passes on the exact release commit.
- [ ] TypeScript strict typecheck passes.
- [ ] Vite production build passes.
- [ ] Dependency audit has no unreviewed high/critical issue.
- [ ] No secrets, tokens, private notes or credentials are present in the repository or client bundle.

## Navigation and content

- [ ] Workspace histories stop at 500 records, expose JSON export, and never silently discard existing entries.

- [ ] Every public navigation destination opens; disabled destinations remain absent from visible menus and cards.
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

## Manual launch pass — owner: Marcos

Run these checks against the deployed Pages URL after the PR CI is green. Record the tested commit, date, browser/version, device or viewport, result, and screenshots for every failure. Do not mark a check complete based only on CI.

### Desktop browser pass

- [ ] Test the deployed site at 1440×900 and 1280×800 in current Chrome and Firefox (Safari where available).
- [ ] With all five feature flags disabled, confirm the menu contains no Scouting, Operations, Team Hub, Tactical Lab, Utility Lab, Match Preparation, VOD Studio, Competitive, Competition Centre or Intelligence Hub entry.
- [ ] Confirm the overview page has no Competitive card and no visible control that routes to a disabled section.
- [ ] Open each public destination from the menu and from its in-page links; verify the URL, page heading and browser Back/Forward behaviour.
- [ ] Paste direct URLs for each disabled route (including nested VOD/competitive routes); each must resolve to the Coming soon page without rendering gated content.
- [ ] Expand and collapse every navigation group; verify active-page indication and no clipped labels.
- [ ] Switch EN → ES → EN on the overview, Academy, lessons/manuals, maps, player settings, research, archive, tools and legal pages. Check headings, body copy, controls, empty states, placeholders, document title and `html[lang]`.
- [ ] Exercise search, filters, map dossiers, lesson dossiers, player comparison, sensitivity calculator, session builder, print and JSON export where available.
- [ ] Confirm form labels remain visible, validation is understandable, and no sample/demo values are presented as live or verified user data.
- [ ] Use keyboard only: Tab/Shift+Tab, Enter, Space and Escape. Confirm the skip link, visible focus, menu focus containment, Escape dismissal and focus return to the menu trigger.
- [ ] Check all images for meaningful alternative text or intentional decorative treatment; inspect headings and landmark order with browser accessibility tools.
- [ ] Check text and control contrast against WCAG 2.2 AA (4.5:1 normal text, 3:1 large text and meaningful UI boundaries); verify hover, active, disabled and focus states.
- [ ] Set browser zoom to 200% and 400%; confirm no horizontal page overflow, hidden controls or overlapping text.
- [ ] Enable reduced motion in the OS/browser; confirm navigation and page transitions do not animate unnecessarily.

### Mobile and tablet pass

- [ ] Test real mobile hardware where possible, plus responsive viewports 320×720, 390×844, 768×1024 and 1024×768.
- [ ] Open/close the menu using its button, backdrop and Escape (with a keyboard); confirm the page behind the open drawer does not scroll.
- [ ] Confirm menu items and all primary controls have usable touch targets (aim for at least 44×44 CSS px) and do not overlap safe areas.
- [ ] Scroll every public page; check cards, tables, forms, filters, dialogs, footer links and long headings for clipping or horizontal scrolling.
- [ ] Switch language while the mobile menu is open and closed; confirm labels and page title update without layout breakage.
- [ ] Rotate between portrait and landscape and repeat the menu, navigation, search and form checks.

### Lighthouse and performance evidence

- [ ] Run Chrome DevTools Lighthouse on the deployed production URL, not the Vite development server.
- [ ] Save separate Mobile and Desktop reports for the exact tested commit; record URL, commit SHA, date, browser version and throttling profile.
- [ ] Run Performance, Accessibility, Best Practices and SEO categories. Investigate every error and every serious/critical accessibility finding; do not hide warnings by disabling audits.
- [ ] Record Performance, Accessibility, Best Practices and SEO scores, plus LCP, INP/TBT proxy, CLS, FCP and Speed Index. Note that Lighthouse lab TBT is not field INP.
- [ ] Use the release targets as goals, not as claimed results: LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 at the 75th percentile when field data exists.
- [ ] Inspect failed network requests, console errors, image/font payloads, layout shifts and third-party requests. Repeat once on a slow mobile profile.
- [ ] Attach both Lighthouse HTML/JSON reports and a short issue list to the release record. Do not claim Core Web Vitals compliance from a single Lighthouse run.

### Sign-off record

- Tested commit:
- Date and tester:
- Desktop browser / OS:
- Mobile device / browser:
- Lighthouse Mobile report:
- Lighthouse Desktop report:
- Open defects / follow-up PRs:
- Sign-off:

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
