# Portfolio · Dependency report

Stage A registry checks used `npm.cmd outdated --json` and `npm.cmd audit --json`. Direct packages omitted by a successful outdated check are shown at installed latest. A dash means no direct advisory returned. No CVE identifiers were supplied by npm. The advisory links below identify the reports. Disk bytes measure individual package folders, including any nested dependencies. They do not estimate tree-shaken browser bytes. See the bundle table in 00.

| Package | Scope | Current | Latest | CVEs / advisory | Disk B | Licence | Action |
|---|---|---|---|---|---|---|---|
| @fontsource-variable/bricolage-grotesque | app | 5.3.2 | 5.3.2 | — | 546213 | OFL-1.1 | Keep |
| @fontsource-variable/inter-tight | app | 5.3.1 | 5.3.1 | — | 483377 | OFL-1.1 | Keep |
| @fontsource-variable/jetbrains-mono | app | 5.3.1 | 5.3.1 | — | 203914 | OFL-1.1 | Keep |
| @fontsource/instrument-serif | app | 5.3.1 | 5.3.1 | — | 147210 | OFL-1.1 | Keep |
| @fontsource/pinyon-script | app | 5.3.1 | 5.3.1 | — | 181130 | OFL-1.1 | Keep |
| @react-three/drei | app | 10.7.9 | 10.7.9 | — | 1753692 | MIT | Keep |
| @react-three/fiber | app | 9.8.2 | 9.8.2 | — | 2399634 | MIT | Keep |
| gsap | app | 3.15.1 | 3.15.1 | — | 6274260 | Standard 'no charge' license | Keep |
| lenis | app | 1.3.31 | 1.3.32 | — | 538800 | MIT | Keep |
| lucide-react | app | 0.553.0 | 1.94.0 | — | 35698259 | ISC | Keep |
| react | app | 19.3.1 | 19.3.1 | — | 178663 | MIT | Keep |
| react-dom | app | 19.3.1 | 19.3.1 | — | 8067632 | MIT | Keep |
| three | app | 0.180.0 | 0.187.0 | — | 30764975 | MIT | Keep |
| zustand | app | 5.1.0 | 5.1.0 | — | 111698 | MIT | Keep |
| @axe-core/playwright | dev | 4.14.1 | 4.14.1 | — | 48901 | MPL-2.0 | Keep |
| @types/node | dev | 24.19.5 | 26.6.12 | — | 2615177 | MIT | Keep |
| @types/react | dev | 19.3.4 | 19.3.4 | — | 408472 | MIT | Keep |
| @types/react-dom | dev | 19.3.0 | 19.3.0 | — | 32862 | MIT | Keep |
| @types/three | dev | 0.180.0 | 0.187.0 | — | 1640565 | MIT | Keep |
| @vitejs/plugin-react | dev | 5.2.0 | 6.3.1 | — | 46248 | MIT | Keep |
| playwright-core | dev | 1.66.0 | 1.66.1 | — | 14145929 | Apache-2.0 | Keep |
| sharp | dev | 0.34.5 | 0.35.6 | high | 653804 | Apache-2.0 | Review upgrade |
| tsx | dev | 4.23.16 | 4.23.16 | — | 405249 | MIT | Keep |
| typescript | dev | 5.9.3 | 7.1.2 | — | 23625066 | Apache-2.0 | Keep |
| vite | dev | 7.3.8 | 8.4.4 | — | 2244502 | MIT | Keep |

- sharp (high, affected range `<=0.35.5-rc.1`) [GHSA-f88m-g3jw-g9cj](https://github.com/advisories/GHSA-f88m-g3jw-g9cj), [GHSA-rgj7-g3m4-5g8c](https://github.com/advisories/GHSA-rgj7-g3m4-5g8c), [GHSA-wq5f-xc86-pv6w](https://github.com/advisories/GHSA-wq5f-xc86-pv6w)

Multiple versions in the lock include fflate, semver, three, zustand. Check peer ranges before deduplicating Three or Zustand. Respect GSAP redistribution terms and retain font licences. Abandonment and legal clearance UNVERIFIED.

The audit proposes sharp 0.35.6 outside ^0.34.5 and flags it as a breaking update. Keep pending approval, isolate scripts/materials.ts from untrusted files and validate asset output on upgrade. The runtime UI does not import sharp.

## Follow-up

No project dependency or lockfile changed. The optional drag chunk measures 41.96 KB raw and 16.30 KB gzip. Vite measured entry 167.35 → 150.73 KB gzip. The remaining advisory concerns the asset tool, outside the automatic version scope.
