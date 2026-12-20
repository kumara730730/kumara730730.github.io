# Portfolio · PR description

## Summary

The portfolio transferred 323,236 fewer bytes on the recorded mobile navigation. Performance rose from 32 to 79 and SEO from 92 to 100. The measured entry is smaller, but 150,318 B gzip still misses the strict 150,000 B goal. The optional Stage chunk appeared in the baseline trace and fell outside the final trace. It is still available and those bytes are not permanent savings.

## Scope

- b250a16 · perf: size project images and prioritize opening assets
- 2ece691 · perf: refresh GitHub data as its section approaches
- a82c185 · fix: preserve intrinsic aspect ratios for fluid image widths
- 319569f · chore: declare both protections on new-window links
- 95ac33b · feat: describe the public document for crawlers and social previews
- 51c206f · chore: expose static checks and a pinned formatting command
- dc9eaff · ci: check builds, smoke flows and mobile Lighthouse budgets
- 2c24c5b · perf: roll back the display preload after slower first paint
- 7bd7019 · perf: split drag plugins only needed by multiple certificates

## Validation

| Profile | Performance | Accessibility | Best practices | SEO | FCP ms | LCP ms | CLS | TBT ms | Transferred B | Requests |
|---|---|---|---|---|---|---|---|---|---|---|
| Before mobile | 32 | 100 | 100 | 92 | 2225.4 | 5534.0 | 0.2018 | 2151.5 | 1103336 | 17 |
| After mobile | 79 | 100 | 100 | 100 | 2255.6 | 5030.6 | 0.008 | 74.5 | 780100 | 14 |
| Change | 47 | 0 | 0 | 8 | 30.2 | -503.4 | -0.1938 | -2077.0 | -323236 | -3 |
| Before desktop | 59 | 100 | 100 | 92 | 485.5 | 1096.6 | 0.1067 | 1002.5 | 1202504 | 20 |
| After desktop | 99 | 100 | 100 | 100 | 484.8 | 944.8 | 0.0077 | 0 | 780100 | 14 |
| Change | 40 | 0 | 0 | 8 | -0.7 | -151.8 | -0.099 | -1002.5 | -422404 | -6 |

The clean build, TypeScript, unused-variable checks, smoke syntax and Chrome integration tests passed. Chrome exercised music playback and keyboard controls, the menu, both cases, zoom, touch previews, five viewport widths, the GitHub 403 fallback and blocked WebGL. Normal motion mounted a canvas without page errors. A separate check recorded zero initial GitHub calls and two after approaching the section. Multi-certificate dragging is UNVERIFIED because the dataset contains one certificate.

The four home and index screenshot pairs were pixel-identical. Early case heights differed because aspect ratios now reserve space for lazy images. We rebuilt 797a973, requested every case image, awaited decode and compared both builds. At 1366 px the index, F1 and Watch heights matched at 8354, 6887 and 6959 px. At 390 px they matched at 7746, 4546 and 4360 px. Individual image display sizes matched in all six comparisons.

## Review before release

Approve a range-breaking sharp upgrade and asset comparison. Choose the preferred apex or www host before changing the canonical. Decide whether the animated entry should remain the default and supply verifiable outcomes for the featured work. Field INP, physical devices and the hosted CI run remain UNVERIFIED. See [all results](09_after_metrics.md) and [commit log](10_change_log.md). The public pages have not been redeployed.

## Rollback

Revert the relevant logical commits in reverse order and repeat the local checks from 00. Keep the audit for comparison.
