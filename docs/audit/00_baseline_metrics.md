# Portfolio · Baseline metrics

Stage A at `797a973` on 20 December 2026. Inferred audience — recruiters and collaborators. Positioning — software developer combining interactive front ends and data services (index.html:6). Custom domain in CNAME:1, static deployment likely GitHub Pages, actual host UNVERIFIED. No analytics script found.

## System inventory

React 19 with Vite 7.3.8, strict TypeScript 5.9, npm, CSS Modules and tokens. Single client root with hash navigation, no CMS, deploy dist only (README.md:20). Vite compiles a module entry plus Stage and Devices chunks. No baseline CI workflow. Resume and contact use a local PDF and clipboard with status feedback. No form processor.

Opening, Hero, About, Selected, ProjectIndex, Skills, GitHub, Certificates and Contact render from src/main.tsx:97. Navigation, Music, Sword, Viewer and Stage wrap the content. Work handles both case studies. GSAP, Lenis, Zustand, R3F and Drei support motion. Local WebP, PNG, JPEG, SVG, WOFF2 and optional WAV, no deployed video, GLB or Lottie. GitHub REST is the live third party with a bundled fallback, no remote font, analytics embed or chat.

## Reproduce

Windows, Git 2.55.0.windows.5, Node 25.9.0, npm 11.12.1, Python 3.13.11, Chrome 159.0.8154.108, Lighthouse 12.8.2, Playwright Core 1.66.0 and axe Playwright 4.14.1. Tracked files were extracted with `git archive --format=zip HEAD -o snapshot.zip` and `python -m zipfile -e snapshot.zip scratch`. Local caches, credentials and ignored media excluded. Use the revision above in place of HEAD when repeating the baseline from this branch. Run from the repository root. Set NEXT_TELEMETRY_DISABLED=1. Installs use a warm offline cache. Timers include process startup and concurrent local work.

| Command | Exit | Wall seconds |
|---|---|---|
| npm.cmd ci --offline --no-audit --no-fund | 0 | 63.35 |
| npm.cmd run check | 0 | 18.73 |
| npm.cmd run build | 0 | 56.19 |

The first sandboxed build failed reading the Vite config after 27.34 s. The isolated retry above passed. Smoke passed desktop controls, audio, blocked GitHub, case navigation, touch, five widths, no-WebGL fallback and axe. Lint absent at baseline.

```sh
node node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 35082 --strictPort
node scripts/smoke.mjs http://127.0.0.1:35082/
node docs/audit/measure.cjs http://127.0.0.1:35082 before1
lighthouse http://127.0.0.1:35082 --quiet --output=json --output-path=mobile.json --chrome-flags="--headless --disable-background-networking" --only-categories=performance,accessibility,best-practices,seo
lighthouse http://127.0.0.1:35082 --quiet --output=json --output-path=desktop.json --chrome-flags="--headless --disable-background-networking" --only-categories=performance,accessibility,best-practices,seo --preset=desktop
```

Run the last four commands while the server is running. The CLI was installed outside the project with `npm.cmd install --prefix tools --ignore-scripts --no-audit --no-fund lighthouse@12.8.2 --prefer-offline` and invoked via its Node entry point. First sandbox run could not connect to Chrome. The successful local retry is recorded below. Set NODE_PATH to the absolute node_modules folder containing playwright-core and @axe-core/playwright. The reference copy of measure.cjs is stored alongside this report. Copy it into the snapshot if benchmarking the original commit. The probe writes local JSON and screenshots to the temporary directory. Keep those out of Git.

- Mobile 412 × 823, DPR 1.75, simulate 1638.4 Kbps, RTT 150 ms, CPU ×4.
- Desktop 1350 × 940, DPR 1, simulate 10240 Kbps, RTT 40 ms, CPU ×1.

One cold navigation per profile, no field data. INP UNVERIFIED. TBT describes blocking during load. It cannot establish interaction latency. Timings and scores fluctuate, especially with software WebGL, other jobs and third parties. Never treat a single delta as causal.

## Results

Bytes are decimal, gzip level 9 per file. The route sampler uses fresh contexts at 1366 × 768 with reduced motion, checks width at 390 × 844, waits for fonts and samples after 1.05 s. Includes local prefetches and excludes external traffic. Wide and Narrow are document widths. Lighthouse uses normal motion and includes external requests. The probe mocks GitHub with HTTP 403. Lighthouse can request the public API and the deferred 3D scene. Vite logged 491.83 KB / 167.35 KB gzip for entry, 891.75 / 241.97 KB for Stage and 79.83 / 24.75 KB for Devices. The optional Stage explains why a full navigation can exceed the entry alone. The static inventory covers dist/ including the résumé and optional audio. Install size sums file lengths under node_modules, excluding external caches. Lock count includes platform alternatives. See 06 for per-package evidence.

| Profile | Performance | Accessibility | Best practices | SEO | FCP ms | LCP ms | CLS | TBT ms | Transferred B | Requests |
|---|---|---|---|---|---|---|---|---|---|---|
| mobile | 32 | 100 | 100 | 92 | 2225.4 | 5534.0 | 0.2018 | 2151.5 | 1103336 | 17 |
| desktop | 59 | 100 | 100 | 92 | 485.5 | 1096.6 | 0.1067 | 1002.5 | 1202504 | 20 |

| State | HTTP | Req | JS | JS gz | CSS | CSS gz | Images | Fonts | Wide | Narrow |
|---|---|---|---|---|---|---|---|---|---|---|
| / | 200 | 14 | 491825 | 166929 | 42819 | 10576 | 389006 | 277996 | 1366 | 390 |
| /#projects | 200 | 15 | 491825 | 166929 | 42819 | 10576 | 462540 | 277996 | 1366 | 390 |
| /#work/f1-specialist | 200 | 14 | 491825 | 166929 | 42819 | 10576 | 428430 | 277996 | 1366 | 390 |
| /#work/watch-ai | 200 | 14 | 491825 | 166929 | 42819 | 10576 | 428430 | 277996 | 1366 | 390 |

| Measure | Value |
|---|---|
| JS | 1463406 |
| JS gzip | 431010 |
| CSS | 42819 |
| CSS gzip | 10555 |
| Images | 1236892 |
| Fonts | 277996 |
| Static inventory | 5104556 |
| Direct packages | 25 |
| Locked entries | 225 |
| Installed bytes | 314884590 |

| Type | Files | Bytes | gzip bytes |
|---|---|---|---|
| Other | 1 | 18 | 38 |
| image | 14 | 1236892 | 1220797 |
| .html | 1 | 2289 | 943 |
| .pdf | 1 | 4282 | 2266 |
| font | 5 | 277996 | 278138 |
| .js | 3 | 1463406 | 431010 |
| .css | 1 | 42819 | 10555 |
| .wav | 2 | 2076854 | 1949906 |

| Artifact | Bytes | gzip bytes |
|---|---|---|
| dist/audio/afterglow.wav | 1176044 | 1103730 |
| dist/audio/night-train.wav | 900810 | 846176 |
| dist/assets/Stage-CJINZttS.js | 891752 | 240106 |
| dist/assets/index-D6ify1tB.js | 491825 | 166367 |
| dist/assets/cs50x-certificate.png | 246284 | 238408 |
| dist/sculpture.webp | 210110 | 210193 |
| dist/social.jpg | 189461 | 186930 |
| dist/assets/bricolage-grotesque-latin-standard-normal-C5Lc8Qmc.woff2 | 131548 | 131598 |
| dist/assets/f1-grid.webp | 99160 | 98913 |
| dist/assets/Devices-DeXhLgmO.js | 79829 | 24537 |
| dist/assets/answer.webp | 77782 | 77100 |
| dist/assets/f1.webp | 77112 | 77027 |
| dist/assets/watch.webp | 73534 | 73577 |
| dist/assets/demo.webp | 60666 | 60003 |
| dist/assets/my image.jpeg | 56158 | 53451 |
| dist/assets/source.webp | 53192 | 52798 |
| dist/assets/classification.webp | 47582 | 46903 |
| dist/assets/inter-tight-latin-wght-normal-DX-nOvPD.woff2 | 44872 | 44870 |
| dist/assets/index-bowBFiPS.css | 42819 | 10555 |
| dist/assets/jetbrains-mono-latin-wght-normal-B9CIFXIH.woff2 | 40404 | 40437 |
| dist/assets/pinyon-script-latin-400-normal-HCoaxbyT.woff2 | 39044 | 39077 |
| dist/assets/sword.png | 37182 | 36839 |
| dist/assets/instrument-serif-latin-400-italic-DKMiL14s.woff2 | 22128 | 22156 |
| dist/grain.png | 8444 | 8467 |
| dist/favicon.svg | 225 | 188 |

## Interpretation

All LCP and CLS values in this report are lab readings. The transfer totals include headers as reported by Lighthouse. The route table uses uncompressed response bodies and locally computed gzip estimates. Requests may include repeated URLs. The static inventory sums unique file paths once. These scopes answer different questions.

GitHub requests, local storage and the résumé link are the main surfaces to review for privacy and contact friction. No form submission, ad tracker or marketing cookie was identified in the entry source. Inspect headers at the actual host before choosing a CSP.
