# Portfolio · Change log

Branch `chore/portfolio-optimisation` from `797a973`. Each implementation hash below was resolved with `git show --name-only`. Measurements are checkpoint or final observations unless explicitly marked as estimates.

### b250a16 · perf: size project images and prioritize opening assets

Added a small responsive portrait, declared image dimensions and deferred decorative previews. Tried a display font preload. Avoid oversized downloads and late gallery shifts.

- Files — index.html, public/assets/portrait-192.webp, src/components/Opening.tsx, src/components/Work.tsx
- Before → after — Portrait 56158 → 2408 B. Display preloads 0 → 1 during the trial.

### 2ece691 · perf: refresh GitHub data as its section approaches

Gated the remote GitHub refresh on the existing visibility observer. Keep the bundled fallback available before the section approaches.

- Files — src/components/Sections.tsx
- Before → after — 2 cold calls on entry → 0. Two calls after scroll.

### a82c185 · fix: preserve intrinsic aspect ratios for fluid image widths

Explicitly preserved automatic display heights at fluid widths. Keep intrinsic aspect ratios when HTML dimensions are present.

- Files — src/styles/site.module.css
- Before → after — 0 → 2 height safeguards. All six settled layout comparisons matched.

### 319569f · chore: declare both protections on new-window links

Added explicit noopener alongside noreferrer. Consistent handling of external windows.

- Files — src/components/Music.tsx, src/components/Navigation.tsx, src/components/Sections.tsx, src/components/Work.tsx
- Before → after — 0 → 6 JSX sites with both tokens.

### 95ac33b · feat: describe the public document for crawlers and social previews

Added a sitemap, robots and an explicit Twitter image. Hash states share the existing root canonical.

- Files — index.html, public/robots.txt, public/sitemap.xml
- Before → after — 0 → 2 discovery files. Mobile SEO 92 → 100.

### 51c206f · chore: expose static checks and a pinned formatting command

Added compiler-backed lint with an explicit formatting command. Preserve the existing check and build scripts.

- Files — package.json
- Before → after — 0 → 2 new scripts. Lint passed.

### dc9eaff · ci: check builds, smoke flows and mobile Lighthouse budgets

Added CI with preview smoke and Lighthouse. Provide PR checks.

- Files — .github/workflows/site.yml
- Before → after — 0 → 1 workflow. YAML parsed.

### 2c24c5b · perf: roll back the display preload after slower first paint

Reverted the extra Bricolage preload. The first trial regressed FCP from 2225 to 2364 ms and LCP from 5534 to 5617 ms with nearly unchanged CLS.

- Files — index.html
- Before → after — Extra font preload 1 → 0. Final FCP 2256 ms after the subsequent split.

### 7bd7019 · perf: split drag plugins only needed by multiple certificates

Moved drag registration and setup to a conditional chunk. One certificate has no drag interaction. The buttons remain available if the chunk fails.

- Files — src/components/Sections.tsx, src/components/certificate-drag.ts
- Before → after — Vite trial entry 167.50 → 150.73 KB gzip. No drag chunk on initial navigation.

## Review

Reviewed the first ten ranked source locations against the base commit, checked the diff and compared the suite results in 09. No new credential values, contact details or identity claims were introduced. The artwork variants use existing assets. No original media, project, page or public destination was removed. No push or deployment. The reporting helper was also scoped to this repository, formatted and rerun against the local build. Its output is stored outside Git.

The duplicate portrait is a smaller encoding of the existing public photo with no new source information. No host header file was added because hosting is unconfirmed.

## Asset settings

The WebP variant was derived from the existing public image with the project’s image tooling. Width 192 px, original aspect ratio, no enlargement, quality 88 and encoding effort 6. Original files are retained. The staged application was verified using isolated copies. Ignored local dependencies and build output were left untouched.
