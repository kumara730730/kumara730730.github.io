# Portfolio · After metrics

**The portfolio transferred 323,236 fewer bytes on the recorded mobile navigation. Performance rose from 32 to 79 and SEO from 92 to 100. The measured entry is smaller, but 150,318 B gzip still misses the strict 150,000 B goal. The optional Stage chunk appeared in the baseline trace and fell outside the final trace. It is still available and those bytes are not permanent savings.**

## Target review

| Mobile target | Result | Status |
|---|---|---|
| Performance ≥95 | 79 | Miss |
| Accessibility ≥95 | 100 | Pass |
| Best practices ≥95 | 100 | Pass |
| SEO ≥95 | 100 | Pass |
| LCP <2000 ms | 5030.6 | Miss |
| CLS <0.05 | 0.008 | Pass |
| INP <200 ms | Needs field interactions | UNVERIFIED |
| Entry JS <150000 B gzip | 150318 | Miss |

Mobile FCP increased by 30 ms in a single sample. The timed opening, font delivery and initial React and motion code still delay the main content. Approve an optional direct-to-work path, then profile the intro and split optional GSAP work. Leave keyboard navigation synchronous. Allow for the 241.98 KB gzip Stage chunk on GPU-capable devices. Repeat on hardware before attributing the TBT reduction to code alone. INP needs real interaction data or a field collection plan with consent review. TBT is reported separately. A production run with controlled caches, physical mobile hardware and a median of several navigations is still needed.

## Before and after

Use the commands, device profiles, smoke server and traffic definitions in [00](00_baseline_metrics.md). Change the output prefix to after1. See the target table for the fresh-context entry script estimate. The normal-motion Lighthouse trace can also include optional scripts. Bytes below are decimal. Positive deltas mean larger values. Timings are one run per profile and include machine contention.

| Profile | Performance | Accessibility | Best practices | SEO | FCP ms | LCP ms | CLS | TBT ms | Transferred B | Requests |
|---|---|---|---|---|---|---|---|---|---|---|
| Before mobile | 32 | 100 | 100 | 92 | 2225.4 | 5534.0 | 0.2018 | 2151.5 | 1103336 | 17 |
| After mobile | 79 | 100 | 100 | 100 | 2255.6 | 5030.6 | 0.008 | 74.5 | 780100 | 14 |
| Change | 47 | 0 | 0 | 8 | 30.2 | -503.4 | -0.1938 | -2077.0 | -323236 | -3 |
| Before desktop | 59 | 100 | 100 | 92 | 485.5 | 1096.6 | 0.1067 | 1002.5 | 1202504 | 20 |
| After desktop | 99 | 100 | 100 | 100 | 484.8 | 944.8 | 0.0077 | 0 | 780100 | 14 |
| Change | 40 | 0 | 0 | 8 | -0.7 | -151.8 | -0.099 | -1002.5 | -422404 | -6 |

| Measure | Before | After | Change |
|---|---|---|---|
| JS | 1463406 | 1463028 | -378 |
| JS gzip | 431010 | 430685 | -325 |
| CSS | 42819 | 42450 | -369 |
| CSS gzip | 10555 | 10542 | -13 |
| Images | 1236892 | 1239300 | 2408 |
| Fonts | 277996 | 277996 | 0 |
| Static inventory | 5104556 | 5106473 | 1917 |
| Direct packages | 25 | 25 | 0 |
| Locked entries | 225 | 225 | 0 |
| Installed bytes | 314884590 | 314882584 | -2006 |

| Command | Before s | After s | Change s |
|---|---|---|---|
| npm.cmd ci --offline --no-audit --no-fund | 63.35 | 50.55 | -12.8 |
| npm.cmd run check | 18.73 | 20.41 | 1.68 |
| npm.cmd run build | 56.19 | 54.12 | -2.07 |

## Route results

| State | HTTP | Req | JS | JS gz | CSS | CSS gz | Images | Fonts | Wide | Narrow |
|---|---|---|---|---|---|---|---|---|---|---|
| / | 200 | 13 | 449484 | 150318 | 42450 | 10572 | 258144 | 277996 | 1366 | 390 |
| /#projects | 200 | 15 | 449484 | 150318 | 42450 | 10572 | 408790 | 277996 | 1366 | 390 |
| /#work/f1-specialist | 200 | 13 | 449484 | 150318 | 42450 | 10572 | 354896 | 277996 | 1366 | 390 |
| /#work/watch-ai | 200 | 13 | 449484 | 150318 | 42450 | 10572 | 329270 | 277996 | 1366 | 390 |

### Route changes

| State | HTTP | Req | JS | JS gz | CSS | CSS gz | Images | Fonts | Wide | Narrow |
|---|---|---|---|---|---|---|---|---|---|---|
| / | 0 | -1 | -42341 | -16611 | -369 | -4 | -130862 | 0 | 0 | 0 |
| /#projects | 0 | 0 | -42341 | -16611 | -369 | -4 | -53750 | 0 | 0 | 0 |
| /#work/f1-specialist | 0 | -1 | -42341 | -16611 | -369 | -4 | -73534 | 0 | 0 | 0 |
| /#work/watch-ai | 0 | -1 | -42341 | -16611 | -369 | -4 | -99160 | 0 | 0 | 0 |

## Verification

The clean build, TypeScript, unused-variable checks, smoke syntax and Chrome integration tests passed. Chrome exercised music playback and keyboard controls, the menu, both cases, zoom, touch previews, five viewport widths, the GitHub 403 fallback and blocked WebGL. Normal motion mounted a canvas without page errors. A separate check recorded zero initial GitHub calls and two after approaching the section. Multi-certificate dragging is UNVERIFIED because the dataset contains one certificate.

The four home and index screenshot pairs were pixel-identical. Early case heights differed because aspect ratios now reserve space for lazy images. We rebuilt 797a973, requested every case image, awaited decode and compared both builds. At 1366 px the index, F1 and Watch heights matched at 8354, 6887 and 6959 px. At 390 px they matched at 7746, 4546 and 4360 px. Individual image display sizes matched in all six comparisons. The probe compared headings, main, header and dialog rectangles at 1366 × 768 and 390 × 844 in reduced motion. 4 routes or hash states returned 200. 2 distinct same-origin anchor paths returned 200, with fragments checked through browser flows. No uncaught page exception in the route probe. The same axe rule set ran before and after. See [08](08_a11y_report.md).

| Command | Exit | Wall seconds |
|---|---|---|
| npm.cmd ci --offline --no-audit --no-fund | 0 | 50.55 |
| npm.cmd run check | 0 | 20.41 |
| npm.cmd run build | 0 | 54.12 |
| npm.cmd run lint | 0 | 13.55 |

The initial trial entry weighed 167.50 KB gzip and the display preload was reverted. The final Vite entry measured 150.73 KB gzip and optional certificate drag code moved into a 16.30 KB gzip chunk.

Checks ran at the performance checkpoint and again on the final application tree. Validation was grouped across related commits. Build logs at the checkpoint showed 1463674 B of static JS and 42819 B CSS. The final inventory below also includes lazy chunks, unused fallback assets and any original variants. Small byte differences can reflect LF vs CRLF and rebuilt hashes.

## Limits

Public HEAD checks used Python urllib with a 14-second timeout and followed redirects. They describe the previously deployed versions. Local checks do not validate release headers, external provider correctness, every external profile or social card rendering. Production compression, field INP, actual iOS and Safari, print, every assistive technology and the remote CI run are UNVERIFIED. No monitoring or analytics service was added. The workflow warns at 95, 2 s LCP and 0.05 CLS and fails nonperformance scores below 90. Validate the thresholds on hosted runners.

## Final static inventory

| Type | Files | Bytes | gzip bytes |
|---|---|---|---|
| Other | 1 | 18 | 38 |
| image | 15 | 1239300 | 1223228 |
| .html | 1 | 2316 | 941 |
| .pdf | 1 | 4282 | 2266 |
| .txt | 1 | 69 | 85 |
| .xml | 1 | 160 | 148 |
| font | 5 | 277996 | 278138 |
| .js | 4 | 1463028 | 430685 |
| .css | 1 | 42450 | 10542 |
| .wav | 2 | 2076854 | 1949906 |

| Artifact | Bytes | gzip bytes |
|---|---|---|
| dist/audio/afterglow.wav | 1176044 | 1103730 |
| dist/audio/night-train.wav | 900810 | 846176 |
| dist/assets/Stage-CSp9qL-p.js | 891752 | 240109 |
| dist/assets/index-BXFc1n78.js | 449484 | 149825 |
| dist/assets/cs50x-certificate.png | 246284 | 238408 |
| dist/sculpture.webp | 210110 | 210193 |
| dist/social.jpg | 189461 | 186930 |
| dist/assets/bricolage-grotesque-latin-standard-normal-C5Lc8Qmc.woff2 | 131548 | 131598 |
| dist/assets/f1-grid.webp | 99160 | 98913 |
| dist/assets/Devices-BO2mX4Bj.js | 79829 | 24537 |
| dist/assets/answer.webp | 77782 | 77100 |
| dist/assets/f1.webp | 77112 | 77027 |
| dist/assets/watch.webp | 73534 | 73577 |
| dist/assets/demo.webp | 60666 | 60003 |
| dist/assets/my image.jpeg | 56158 | 53451 |
| dist/assets/source.webp | 53192 | 52798 |
| dist/assets/classification.webp | 47582 | 46903 |
| dist/assets/inter-tight-latin-wght-normal-DX-nOvPD.woff2 | 44872 | 44870 |
| dist/assets/index-DjifHijw.css | 42450 | 10542 |
| dist/assets/certificate-drag-CeO4w2-W.js | 41963 | 16214 |
| dist/assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2 | 40404 | 40437 |
| dist/assets/pinyon-script-latin-400-normal-HCoaxbyT.woff2 | 39044 | 39077 |
| dist/assets/sword.png | 37182 | 36839 |
| dist/assets/instrument-serif-latin-400-italic-DKMiL14s.woff2 | 22128 | 22156 |
| dist/grain.png | 8444 | 8467 |
| dist/assets/portrait-192.webp | 2408 | 2431 |
| dist/favicon.svg | 225 | 188 |

## Further coverage

Test printing the résumé separately from the dark portfolio. A server-side canonical for each study would require approval to move away from hash links. The non-JS links in index.html remain available.
