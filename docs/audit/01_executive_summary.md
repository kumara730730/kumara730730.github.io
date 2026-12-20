# Portfolio · Executive summary

**Baseline grade C · 3.4/5** at `797a973`. Inferred audience — recruiters and collaborators. Positioning — software developer combining interactive front ends and data services (index.html:6). Custom domain in CNAME:1, static deployment likely GitHub Pages, actual host UNVERIFIED. No analytics script found.

**Biggest first-impression risk** — The 4.4-second opening delays the project evidence. Normal-motion mobile LCP measured 5.53 s and decorative work can continue while visitors look for the first project.

**Keep** — Hash deep links, working lap controls, an outlined architecture, accessible gallery controls, a local résumé and offline GitHub data give reviewers several ways to check the work.

| Mobile performance | Accessibility | Best practices | SEO | LCP ms | CLS | Probe JS gzip B |
|---|---|---|---|---|---|---|
| 32 | 100 | 100 | 92 | 5534.0 | 0.2018 | 166929 |

## Five changes with the best return on time

1. **Right-size the portrait and reserve images** — Use a small WebP candidate, explicit dimensions and lazy project previews. Prioritize the actual case cover. (P02, S)
2. **Restore crawler discovery files** — Add root sitemap, robots and explicit Twitter image fields. (P06, S)
3. **Delay offscreen GitHub requests** — Refresh the snapshot only when GitHub approaches the viewport. (P07, S)
4. **Bring critical typography forward** — Preload the existing Latin display face and check shifts again. (P05, S)
5. **Show proof earlier** — Approve testing a direct project-first opening with an optional film. (P04, S)

See [measurements](00_baseline_metrics.md), [ranked findings](02_findings.md) and [verification](09_after_metrics.md). Estimates are directional unless a measured byte count is given.

## After optimisation

The portfolio transferred 323,236 fewer bytes on the recorded mobile navigation. Performance rose from 32 to 79 and SEO from 92 to 100. The measured entry is smaller, but 150,318 B gzip still misses the strict 150,000 B goal. The optional Stage chunk appeared in the baseline trace and fell outside the final trace. It is still available and those bytes are not permanent savings.

The [engineering scorecard](03_scorecard.md) moved from 3.4 to 3.6 out of 5. The mobile performance, LCP and first-load JS targets remain open. Field INP is UNVERIFIED.
