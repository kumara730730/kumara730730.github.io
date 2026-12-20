# Portfolio · Findings

Locations refer to `797a973`. Within each severity, earlier entries prioritize reach and likely return per hour.

### [P01] Reduce initial script and animation work
- Severity: High
- Dimension: Performance
- Location: src/main.tsx:15
- Evidence: Entry 167.35 KB gzip. Mobile TBT 2152 ms. Stage was also requested during the Lighthouse run.
- Impact: Visitors can wait for input while motion starts.
- Fix: Profile ScrollTrigger and SplitText, then separate optional motion from navigation without changing timing.
- Expected gain: At least 17.35 KB needed from entry alone.
- Effort: M
- Risk of change: Med
- Auto-fixable in Stage B: No

### [P02] Right-size the portrait and reserve images
- Severity: High
- Dimension: Performance
- Location: src/components/Opening.tsx:195
- Evidence: 1536 × 1024 JPEG is displayed inside 51 or 59px. Lighthouse estimated 55974 B wasted.
- Impact: Mobile data is spent on invisible detail.
- Fix: Use a small WebP candidate, explicit dimensions and lazy project previews. Prioritize the actual case cover.
- Expected gain: About 50 KB on portrait requests plus deferred previews.
- Effort: S
- Risk of change: Low
- Auto-fixable in Stage B: Yes

### [P03] Review the asset builder update
- Severity: High
- Dimension: Security & privacy
- Location: package.json:39
- Evidence: npm reports high severity for dev-only sharp and proposes a range-breaking 0.35.6.
- Impact: Asset processing deserves a controlled upgrade.
- Fix: Approve the upgrade and compare regenerated assets with the originals.
- Expected gain: Address one flagged package.
- Effort: M
- Risk of change: Med
- Auto-fixable in Stage B: No

### [P04] Show proof earlier
- Severity: High
- Dimension: UX & conversion
- Location: src/config/motion.ts:2
- Evidence: Intro duration is 4.4 seconds. Escape and entry buttons exist (Opening.tsx:99).
- Impact: A short recruiter visit can end before the work appears.
- Fix: Approve testing a direct project-first opening with an optional film.
- Expected gain: Up to 4.4 seconds earlier access.
- Effort: S
- Risk of change: Med
- Auto-fixable in Stage B: No

### [P05] Bring critical typography forward
- Severity: Medium
- Dimension: Performance
- Location: src/styles/tokens.css:1
- Evidence: Bricolage about 132 KB. Lighthouse names font loading in a shift cluster. Total mobile CLS 0.202.
- Impact: The hero can move during the reveal.
- Fix: Preload the existing Latin display face and check shifts again.
- Expected gain: One earlier font request. CLS impact UNVERIFIED.
- Effort: S
- Risk of change: Low
- Auto-fixable in Stage B: Yes

### [P06] Restore crawler discovery files
- Severity: Medium
- Dimension: SEO & discoverability
- Location: index.html:20
- Evidence: Lighthouse flagged robots.txt and SEO scored 92. Only the canonical root is a real document.
- Impact: Bots may receive SPA HTML for robots.txt.
- Fix: Add root sitemap, robots and explicit Twitter image fields.
- Expected gain: Resolve the robots failure, up to eight SEO points.
- Effort: S
- Risk of change: Low
- Auto-fixable in Stage B: Yes

### [P07] Delay offscreen GitHub requests
- Severity: Medium
- Dimension: Resilience & observability
- Location: src/components/Sections.tsx:89
- Evidence: Two API calls can begin when content stages. A bundled snapshot is already usable.
- Impact: Third-party latency competes with the opening.
- Fix: Refresh the snapshot only when GitHub approaches the viewport.
- Expected gain: Two cold network requests deferred.
- Effort: S
- Risk of change: Low
- Auto-fixable in Stage B: Yes

### [P08] Automate the production smoke
- Severity: Medium
- Dimension: Maintainability & DX
- Location: package.json:6
- Evidence: Build includes types but smoke requires a separate server and Chrome.
- Impact: Keyboard and overflow checks are easy to miss.
- Fix: Add lint, format and PR checks with a production preview and budgets.
- Expected gain: Repeatable checks for both projects.
- Effort: M
- Risk of change: Low
- Auto-fixable in Stage B: Yes

### [P09] Separate project-specific rendering
- Severity: Medium
- Dimension: Code quality
- Location: src/components/Work.tsx:482
- Evidence: The file spans over 540 lines and branches on the F1 slug for a bespoke chart.
- Impact: A third project can require editing a large component.
- Fix: Extract the lap section behind a typed chapter when adding another case.
- Expected gain: One independent chart module.
- Effort: M
- Risk of change: Med
- Auto-fixable in Stage B: No

### [P14] Split optional drag plugins
- Severity: Low
- Dimension: Performance
- Location: src/components/Sections.tsx:290
- Evidence: Draggable and InertiaPlugin are imported at lines 5–6. Dragging requires multiple certificates, while src/data/certificates.ts:2 contains one.
- Impact: Visitors parse plugins that cannot run on the current collection.
- Fix: Dynamically load the registration and setup only for multiple certificates.
- Expected gain: About 16 KB gzip from the main chunk.
- Effort: S
- Risk of change: Low
- Auto-fixable in Stage B: Yes

### [P10] Check the clipboard recovery path
- Severity: Low
- Dimension: Accessibility (WCAG 2.2 AA)
- Location: src/components/Sections.tsx:397
- Evidence: A role=status toast disappears after 2.5 seconds.
- Impact: Some users may miss the recovery instruction.
- Fix: Test denied permission with a screen reader and approve persistent help if needed.
- Expected gain: One failure state verified.
- Effort: S
- Risk of change: Low
- Auto-fixable in Stage B: No

### [P11] Check real mobile viewport changes
- Severity: Low
- Dimension: Responsive & cross-browser
- Location: src/styles/site.module.css:1815
- Evidence: Multiple narrow breakpoints, svh covers and a fixed overlay. Chrome width tests passed.
- Impact: Safari toolbar and keyboard changes remain uncertain.
- Fix: Check the case gallery on a physical phone in both orientations.
- Expected gain: Cover one unsupported test environment.
- Effort: S
- Risk of change: Low
- Auto-fixable in Stage B: No

### [P12] Track optional 3D dependency cost
- Severity: Low
- Dimension: Dependencies
- Location: src/components/Stage.tsx:9
- Evidence: Stage and Devices together exceed 266 KB gzip. Three and Zustand have multiple locked versions.
- Impact: First interaction can trigger expensive network work.
- Fix: Inspect peer compatibility before unifying versions. Keep the fallback.
- Expected gain: Possible duplicate reduction UNVERIFIED.
- Effort: M
- Risk of change: Med
- Auto-fixable in Stage B: No

### [P13] Standardize new-window links
- Severity: Low
- Dimension: Security & privacy
- Location: src/components/Work.tsx:27
- Evidence: Links use noreferrer already. The explicit noopener token is absent.
- Impact: An explicit convention simplifies review.
- Fix: Declare both rel tokens on external new-window anchors.
- Expected gain: Six consistent JSX link sites.
- Effort: S
- Risk of change: Low
- Auto-fixable in Stage B: Yes
