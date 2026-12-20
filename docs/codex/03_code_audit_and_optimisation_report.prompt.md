# Codex Prompt 03 — Portfolio: Code Audit & Optimisation Report

> Save location in repo: `docs/codex/03_code_audit_and_optimisation_report.prompt.md`
> Run from the repository root. Paste everything below the line into Codex.

---

## ROLE

You are a senior front-end/full-stack engineer, performance specialist and hiring-manager-minded reviewer. You are auditing my **personal portfolio website**. It has two jobs: (1) load fast and work flawlessly on every device, and (2) convince a recruiter, client or collaborator within about 30 seconds. Audit both the code and how well the code serves those goals. Produce an evidence-based report and, where safe, apply optimisations.

## CONTEXT BLOCK (fill in if known; otherwise infer and mark "inferred")

- Audience: `<recruiters / freelance clients / peers>`
- Positioning: `<role or specialism I want to be known for>`
- Hosting: `<Vercel / Netlify / GitHub Pages / other>`
- Domain and analytics: `<domain, tool>`
- Targets: Lighthouse ≥ 95 on all four categories (mobile), LCP < 2.0 s, CLS < 0.05, INP < 200 ms, JS shipped on first load < 150 KB gzip (adjust if the stack makes this unrealistic and say why)

## GROUND RULES

1. **Two-stage workflow.**
   - **Stage A (audit, no source changes):** discover, measure baseline, write the report.
   - **Stage B (optimise):** apply only the changes listed below under "Safe auto-fix scope", on branch `chore/portfolio-optimisation`, one commit per logical change, re-measuring after each major change.
2. **Measure, don't guess.** Capture baselines before touching anything: build output sizes, Lighthouse (mobile + desktop) via CLI if available, bundle analysis, image weights, dependency count. If a tool cannot run, say so and use static analysis instead.
3. **Cite evidence** as `path:line` and command output. Mark unverified items `UNVERIFIED`.
4. **No secrets** in output. Report type and location only.
5. **Never change visible copy, branding, layout design, project content, or URLs** without listing it as a recommendation for my approval.
6. **Do not delete** assets, pages or dependencies unless proven unused by search across the repo, and list each removal.
7. Verify after each change: install, build, lint, type-check, tests (if any) must pass. If anything regresses, revert that change and log it.

## PHASE 0 — DISCOVERY

1. Stack, framework and versions, package manager, build tooling, routing and rendering mode (static / SSR / SPA), CSS approach, animation libraries, CMS or data sources, forms and contact handling, deploy config, CI.
2. Page and route inventory, component inventory, asset inventory (images, video, fonts, icons, 3D, Lottie).
3. Third-party scripts and embeds (analytics, chat, fonts, maps, social).
4. Baseline metrics table: build time, total and per-route JS/CSS, image bytes, font bytes, request count, Lighthouse scores and Core Web Vitals (lab), dependency count and install size.

## PHASE 1 — AUDIT (report dimensions)

For each, score 1–5, give evidence, and list findings.

1. **Performance** — render-blocking resources, code splitting, tree-shaking, unused JS/CSS, heavy animation libs for light use, hydration cost, image formats (AVIF/WebP), responsive `srcset`/`sizes`, lazy loading, priority hints for the LCP image, video handling, font loading (`font-display`, subsetting, preload, variable fonts), caching headers, compression, third-party cost, main-thread long tasks, layout shift sources.
2. **Accessibility (WCAG 2.2 AA)** — semantic landmarks and headings, colour contrast, focus order and visible focus, keyboard operation of menus/modals/carousels, alt text quality, ARIA misuse, reduced-motion support, form labels and errors, touch target size, language attribute, skip link.
3. **SEO & discoverability** — title/meta/description per page, canonical, Open Graph and Twitter cards with valid images, structured data (`Person`, `WebSite`, `CreativeWork`/`SoftwareSourceCode`), sitemap, robots, heading structure, internal linking, crawlability of JS-rendered content, 404 handling, redirects.
4. **Code quality** — structure, naming, component size and reuse, duplication, dead code, type safety, lint and format config, error boundaries, magic numbers, hard-coded content that belongs in data files, consistent patterns.
5. **Security & privacy** — dependency CVEs, exposed keys, security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy), form spam and abuse protection, safe external links (`rel="noopener noreferrer"`), cookie/consent compliance for analytics.
6. **Responsive & cross-browser** — breakpoints, fluid type and spacing, overflow bugs, viewport units on mobile, Safari/iOS quirks, dark mode, print styles, no-JS fallback for core content.
7. **UX & conversion (portfolio effectiveness)** — clarity of positioning above the fold, project case-study structure (problem → role → process → result → links), proof (metrics, testimonials, repos, live demos), CTA visibility, contact friction, navigation clarity, time-to-first-meaningful-content, broken or stale links, outdated projects, copy typos and tone consistency.
8. **Maintainability & DX** — README quality, scripts, env handling, how easy it is to add a new project, CI checks, Dependabot/Renovate, test coverage for critical paths.
9. **Dependencies** — outdated, duplicated, abandoned, oversized, replaceable by platform features (e.g. a library used for one trivial effect), licence issues.
10. **Resilience & observability** — error handling for failed fetches, form failure states, uptime monitoring, analytics events for key actions, broken-link checking.

### Finding format (use exactly)

```
### [ID] Short title
- Severity: Critical | High | Medium | Low | Info
- Dimension: <from list>
- Location: path:line
- Evidence: <snippet <= 10 lines or measured value>
- Impact: <effect on users / recruiters / ranking / speed>
- Fix: <specific change>
- Expected gain: <e.g. −180 KB JS, LCP −0.6 s, +8 Lighthouse a11y>
- Effort: S | M | L
- Risk of change: Low | Med | High
- Auto-fixable in Stage B: Yes | No
```

## PHASE 2 — REPORT DELIVERABLES (`docs/audit/`)

- `00_baseline_metrics.md` — exact commands, tool versions, raw numbers, device/network profile used.
- `01_executive_summary.md` — one page: overall grade, the 5 changes with the highest impact-per-hour, what's already good, and the single biggest risk to first impressions.
- `02_findings.md` — all findings sorted by severity, then expected gain / effort.
- `03_scorecard.md` — 10-dimension table, before and (after Stage B) after.
- `04_optimisation_plan.md` — ordered checklist grouped as: Today (<2h) · This week · This month, with dependencies.
- `05_content_and_conversion_review.md` — page-by-page critique with rewritten headline/tagline options (3 each), a recommended case-study template, and a list of projects to feature, rework or retire with reasons.
- `06_dependency_report.md` — table with current, latest, CVEs, size contribution, keep/replace/remove.
- `07_seo_checklist.md` — pass/fail table with fixes.
- `08_a11y_report.md` — issues mapped to WCAG success criteria, with fixes.
- `09_after_metrics.md` — (after Stage B) same measurements as baseline with deltas and a plain-language summary.

## PHASE 3 — STAGE B: SAFE AUTO-FIX SCOPE

You may apply, and must log in `docs/audit/10_change_log.md` (file, change, reason, before → after metric):

- Convert and compress images; add `width`/`height`, `srcset`, lazy loading, and LCP priority hints.
- Font loading improvements (`font-display: swap`, preload critical font, subsetting where tooling exists).
- Remove provably unused dependencies, CSS and dead code.
- Add missing meta tags, Open Graph tags, canonical, sitemap, robots, and JSON-LD `Person` schema, using only facts present in the repo.
- Add `alt` text only where the image is clearly described by filename or surrounding content; otherwise flag it.
- Add `rel="noopener noreferrer"` to external links; add `prefers-reduced-motion` handling; add skip link and visible focus styles if missing, without altering the visual design beyond focus states.
- Code-split or lazy-load heavy, below-the-fold components and non-critical third-party scripts.
- Add security headers via the host's config file if the platform supports it.
- Add lint/format/type-check scripts and a minimal CI workflow (install, lint, build, Lighthouse CI with budgets) if absent.
- Patch dependencies for known vulnerabilities where the update is non-breaking.

**Out of scope without my approval:** visual redesign, copy changes, framework migration, major-version upgrades, removing pages or projects, changing analytics providers.

## PHASE 4 — SELF-REVIEW

1. Re-run the full baseline suite and confirm no regressions in build, lint, type-check, tests, visual layout (describe how you checked), and link integrity.
2. Spot-check 10 findings for accuracy against the source.
3. Confirm every change in the change log exists in git history.
4. Confirm no secrets or personal data were added to the repo.

## DEFINITION OF DONE

- All report files exist with measured before/after data.
- Lighthouse and Core Web Vitals targets met, or a clear explanation of what blocks each unmet target and what it would take.
- Branch `chore/portfolio-optimisation` is clean, builds, and is ready for a pull request with a generated PR description (`docs/audit/11_pr_description.md`).
- Final message to me: ≤ 200 words, before/after score table, top 3 changes made, top 3 items needing my decision, and anything unverified.