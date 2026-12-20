# Portfolio · Scorecard

Engineering judgement on a 1–5 scale. 1 means blocked, 3 usable with material gaps, 5 demonstrated against targets. Equal weights. Grades A ≥4.5, B ≥3.5, C ≥2.5, D ≥1.5, E below. Lighthouse uses its own 0–100 scale.

| Dimension | Before | After | Evidence and remaining constraint |
|---|---|---|---|
| Performance | 2 | 3 | src/main.tsx:15 · Lower JS and CLS, long mobile LCP |
| Accessibility (WCAG 2.2 AA) | 4 | 4 | src/components/Sections.tsx:397 · No axe failures in sampled states |
| SEO & discoverability | 4 | 4 | index.html:20 · Root discovery fixed. Hash pages share one identity |
| Code quality | 4 | 4 | src/components/Work.tsx:482 · Typed cases, large Work module |
| Security & privacy | 3 | 3 | package.json:39 · Existing dev-only sharp advisory awaits decision |
| Responsive & cross-browser | 4 | 4 | src/styles/site.module.css:1815 · Settled gallery sizes match |
| UX & conversion | 3 | 3 | src/config/motion.ts:2 · Intro remains 4.4 seconds |
| Maintainability & DX | 3 | 4 | package.json:6 · Lint and smoke job added |
| Dependencies | 3 | 3 | src/components/Stage.tsx:9 · Three peer ranges need review |
| Resilience & observability | 4 | 4 | src/components/Sections.tsx:89 · Static snapshot still works offline |

Mean 3.4 → 3.6

Evidence locations refer to the Stage A revision. See 10 for the changes behind the revised judgements.
