# Praveen Kumar’s portfolio

## Run and publish

Use Node **22.12+** with npm. Local verification used Node 25.9.0 on Windows. In PowerShell, use `npm.cmd` if the shell blocks the npm script.

```sh
npm ci
npm run dev
```

Open [the development site](http://127.0.0.1:5173/). A first visit starts a 4.4 second title sequence. Press Escape, choose a sound option or wait for silent entry. [Home](http://127.0.0.1:5173/#home), [the project list](http://127.0.0.1:5173/#projects) and [Watch AI](http://127.0.0.1:5173/#work/watch-ai) bypass the intro.

```sh
npm run check
npm run build
npm run preview
```

With [the production preview](http://127.0.0.1:4173/) running, start `npm run test:preview` in a second terminal. The test uses installed Google Chrome, or a Chromium executable specified by `CHROME_PATH`. For a different port, use `npm run test:preview -- http://127.0.0.1:4174/`. The smoke test simulates GitHub rate limiting, runs axe on the home and Watch AI views, and exercises keyboard, touch, audio, case history, certificate zoom, layout widths, the lap chart and a browser without WebGL.

The site targets the domain root. A static host needs the contents of **dist/** including its CNAME. The build command is `npm ci && npm run build`. Static hosts can serve the case links without rewrite rules because the route is after the hash. For a manual GitHub Pages deployment, verify `git remote -v`, choose the gh-pages branch root in Pages settings, then run these commands **only when ready to publish**.

```sh
npm run build
npx gh-pages -d dist --nojekyll
```

That last command writes a remote branch. No deployment or push is part of local verification. If changing the domain, update both CNAME copies, the absolute URLs in `index.html` and `SITE` in `src/config/site.ts`. A repository subpath would also require changing Vite's base and root-relative media paths.

## Folder guide

```text
index.html                         Entry document, metadata, JSON-LD, social preview and no-script links
package.json / package-lock.json   Commands, dependencies and reproducible install
vite.config.ts                     React build, local file restrictions and optional F1 art detection
tsconfig.json                      Strict compiler options and module resolution
CNAME                              Existing custom domain
public/                            Files copied directly to dist at build time
  CNAME                            Custom domain for the published build
  assets/                          Project captures, cover, sword, portrait and certificate
  audio/                           Original instrumentals for the production playlist
  Praveen-Kumar-B-Hegde.pdf         Downloadable one-page résumé
  sculpture.webp                   Still frame for loading, reduced motion and WebGL fallback
  social.jpg / favicon.svg         Social card and tab icon
  grain.png                        Small repeating film texture
audio/portfolio/                   Editable music.json and ignored, local-only MP3
assets/                            Original reference material, kept locally outside the build
archive/                           Earlier page source and its README, retained locally
scripts/
  fetch-github.ts                  Refresh public repositories and contribution snapshot
  materials.ts                     Synthesize the two WAV tracks and generate the grain tile
  smoke.mjs                        Playwright and axe checks against an already running site
src/
  main.tsx                         Page shell, route switch, scene and overlay order
  store.ts                         Shared Zustand state, hash matching and frame inputs
  config/
    site.ts                        Username, cache lifetime, flags, navigation and quote interval
    motion.ts                      Easings, playback durations, scroll timing and reduced motion
    particles.ts                   GPU particle and ripple parameters
    sword.ts                       Blade source, true tip position, rotation and springs
  components/
    Navigation.tsx                 Header, signature, shared links, overlays and scrolling
    Opening.tsx                    Intro, hero, ticker, about and number animation
    Stage.tsx                      WebGL boundary, metal shader and shared canvas
    Dust.tsx                       GLSL particle field and adaptive draw count
    Devices.tsx                    Laptop, phone, browser, custom meshes and screen shader
    Sword.tsx                      Cursor, afterimages, magnetic targets and slash effects
    Work.tsx                       Project views, chapters, gallery and race comparison
    Sections.tsx                   Skills, GitHub, credentials, education and contact
    Music.tsx                      Compact player, record deck and keyboard controls
    audio.ts                       Audio element, gain, analyser and track controls
  data/
    profile.ts                     Identity, bio, availability and contact details
    projects.ts                    Project, Image and chapter types, content and media
    laps.json                      Two 58-lap time series, in seconds, from the saved report
    skills.ts / experience.ts      Technology groups and education timeline
    certificates.ts                Credential metadata, image and verification link
    github.ts                      REST loader and snapshot types
    github.fallback.json           Cached public repository and calendar data
    quotes.ts / tracks.ts          Quote rotation and music playlist
  styles/
    tokens.css                     Self-hosted font faces, palette, sizing and focus rules
    site.module.css                Component styles, breakpoints and motion overrides
dist/                              Generated production output, rebuilt by npm run build
```

## Section map

Line numbers refer to the formatted source and can drift. Search for the marker using `// @section INTRO` and `// @end INTRO`, replacing `INTRO` with the marker in the table. The grain markers sit inside JSX comments. Component filenames are relative to `src/components/` unless a path starts with `src/`. CSS ranges are in `src/styles/site.module.css`. Shared responsive rules start near line 1710. Data filenames are relative to `src/data/`. Motion references mean `motion` in `src/config/motion.ts`. All GLSL is inline in the named source files.

| Visitor experience | Marker, component and exports | CSS lines | Data and tuning |
| --- | --- | --- | --- |
| Choose sound or skip the film opening | `INTRO` · Opening.tsx 16–108 · `Intro` | 354–421 | profile.ts, `features.intro`, `motion.intro`, `motion.inOut`, character stagger in the intro timeline |
| See the portrait and name, open work, download the résumé | `HERO` · Opening.tsx 140–240 · `Hero` | 422–568 | profile.ts, `motion.stagger`, `motion.out`, `.hero h1`, `.photo`, `.art` |
| Tilt the glowing metal knot with the pointer | `HERO_SCULPTURE` · Stage.tsx 11–93, default export `Stage` at 161 | 6–14, 528–568 | `features.models`, `motion.sceneDelay`, `metalVertex`, `metalFragment`, torus radii, segment counts and rotation in local `Sculpture` |
| Read a quote, hover to pause or press for the next | `QUOTES` · Opening.tsx 110–138 · `Ticker` | 569–603, 1439–1453 | quotes.ts, `QUOTE_INTERVAL_MS`, CSS quote keyframes and reduced-motion fade |
| Read the biography and scroll through highlighted words and totals | `ABOUT` · Opening.tsx 263–309 · `About`, `Count` at 242 | 604–699 | profile.ts, projects.ts, certificates.ts, lap count, SplitText stagger and scrub in `About` |
| Scroll the pinned showcase or choose a numbered project | `SELECTED_WORK` · Work.tsx 35–141 · `Selected` | 700–816 | projects.ts, `motion.chapterVh`, `.pinned` and `.device`. Reduced motion uses the numbered controls |
| Rotate models and dissolve one screen into the next | `DEVICES` · Devices.tsx 8–212 · `Devices` | 700–816 | projects.ts, `modelType`, `previewImage`, `glb`, `accent`, `Device` phase, mesh sizing and vertex/fragment shaders |
| Hover a row for a moving preview, tap on touch screens to expand | `PROJECT_INDEX` · Work.tsx 143–230 · `ProjectIndex` | 817–902, 1750–1813 | projects.ts, `previewVideo` or `previewImage`, `motion.preview`, tilt limits, clip path in `.pop` |
| Open a cover, read the problem and solution, follow the system flow, inspect screens and outcomes, choose the next project | `CASE_STUDY` · Work.tsx 232–553 · `CaseStudy`, `Inspect` | 903–1155 | projects.ts and laps.json, cover and flow ScrollTriggers, gallery slide count, sticky feature positions, `LapComparison` scales |
| Follow a reversible technology marquee | `SKILLS` · Sections.tsx 23–74 · `Skills` | 1156–1209 | skills.ts, tween duration, `.marquee` spacing and type sizes |
| Browse stats, repositories, contribution calendar and language mix | `GITHUB` · Sections.tsx 76–225 · `GitHub`, github.ts 18 · `getPublicProfile` | 1210–1300 | github.fallback.json, `GITHUB_USERNAME`, `CACHE_MS`, language colours, result count and hover radius in `GitHub` |
| Inspect or verify the credential and zoom into images | `CERTIFICATES` · Sections.tsx 227–374 · `Certificates`, `Viewer` | 1301–1344, 1388–1418 | certificates.ts, Draggable inertia, edge resistance, rotation and viewer scale. Navigation appears for multiple entries |
| Follow the education timeline | `EDUCATION` · Sections.tsx 376–394 · `Education` | 1345–1387 | experience.ts, line tween in `Certificates`, timeline spacing in `.study` |
| Copy email, follow social links, slash the signature or return home | `CONTACT_FOOTER` · Sections.tsx 396–467 · `Contact` | 1419–1466 | profile.ts, feedback timeout and letter split in `Contact`, shared `Ticker`, `Signature` and `Resume` |
| Open the menu, skip to main, jump to a section | `NAV_MENU` · Navigation.tsx 257–342 · `Navigation`, `num`, `Socials`, `Signature`, `Resume` at 15–38, `useTrap` at 221 | 15–25, 63–300 | profile.ts, `sections`, `motion.stagger`, `--bar`, `--pen`, `.menu` |
| Move the sword, hover actions, tap or click to slash | `SWORD_CURSOR` · Sword.tsx 9–252 · `Sword` | 301–353 | src/config/sword.ts, `spring`, `motion.idle`, `motion.magnet`, `motion.slash`, `motion.fade`, target `data-label` |
| Disturb ambient dust by moving, scrolling or playing music | `PARTICLES` · Dust.tsx 7–108 · `Dust` | 6–14 | src/config/particles.ts, `dust`, local vertex and fragment shaders, `input` and `ripple` in store.ts |
| Play, pause, seek, change track or volume and mute | `MUSIC_PLAYER` · Music.tsx 8–257 · `Music`, `Deck`. audio.ts exports `audio`, `audioAction`, `soundLevel`, `bands`, `sample` | 1468–1710, 2382 onwards | tracks.ts, music.json, fade and analyser size in audio.ts, record animation and deck sizing in CSS |
| Follow the diagonal wipe between destinations | `PAGE_TRANSITIONS` · Navigation.tsx 39–146 · `wipe`, `navigate`, `closeCase` | 26–41 | projects.ts, `motion.wipe`, `motion.inOut`, cover growth tween, `.wipe` polygon |
| Scroll smoothly, see progress and reveal text | `SMOOTH_SCROLL` · Navigation.tsx 148–219 · `useScroll` | 113–130, 2256 onwards | `features.smooth`, `motion.scroll`, `motion.reveal`, scroll velocity clamp, `data-skew` and `data-reveal` |
| See the subtle film texture | `GRAIN` · src/main.tsx 120–122 · local `Portfolio`, no separate export | 42–62 | public/grain.png, `.grain` opacity and stepped transforms, generated by scripts/materials.ts |

## Quick edits

| I want to… | Go to… |
| --- | --- |
| Change my name, signature, role or bio | `src/data/profile.ts` → `profile.name`, `signature`, `role`, `positioning`, `bio`, `quote`, `focus` and `study`. The logo and intro use the two-word signature. Also update static metadata, the PDF and social artwork for a name change. |
| Change my portrait | Replace `public/assets/my image.jpeg` or change `profile.photo`. Tune the grayscale crop with `.photo img`. |
| Add a project | In `src/data/projects.ts`, copy an object in `projects` and give it a unique URL-safe slug. Fill in its links, stack, media and chapters. The numbered stage, rows, next project and case link follow the array order. Use at least one project. |
| Change a model or a preview | Set `modelType` to `browser`, `laptop`, `phone` or `glb`. Put a self-contained GLB in `public/assets/` and set `glb` to its public path. Use a 16∶10 `previewImage` for the device and row. An optional muted `previewVideo` overrides the row. The cover has its own `cover` property. |
| Swap the F1 artwork | Drop `public/assets/F1_car.png` into place, then restart Vite or rebuild. The default is `public/assets/f1-grid.webp`. Actual app captures remain the device textures. |
| Add credentials or edit studies | Enter `title`, `subject`, `issuer`, `date`, `credentialId`, `url` and `image` in `src/data/certificates.ts`. Put images next to `public/assets/cs50x-certificate.png`. Edit the separate `src/data/experience.ts` timeline. |
| Change GitHub accounts | Edit `GITHUB_USERNAME` in `src/config/site.ts` and JSON-LD in `index.html`. Run `npm run refresh:github` and rebuild. The calendar script uses GraphQL when the shell provides `GITHUB_TOKEN` and reads the public contribution grid otherwise. Keep tokens out of browser variables. |
| Change quotes or their speed | Edit `src/data/quotes.ts` and `QUOTE_INTERVAL_MS` in `src/config/site.ts`. The default is 3500 ms. Keep at least one quote. |
| Use my local song | Keep `audio/portfolio/we_rollin.mp3` and `audio/portfolio/music.json` together. For a different track set the exact filename, title, artist, YouTube URL, volume from 0 to 1 and loop choice. Clear `file` to omit it. The MP3 is ignored by Git and excluded from production. |
| Change public music | Add authorised files to `public/audio/` and update `tracks` in `src/data/tracks.ts` with title, artist, credit, source, licence and optional cover or link. Keep at least one playable entry when music is enabled. `npm run materials` regenerates both original WAVs and the grain texture. |
| Replace the sword | Replace `public/assets/sword.png` or update `SWORD_SRC`. See calibration below. |
| Change particle colour, number or strength | Edit `dust.start`, `end`, `desktop`, `mobile`, `min`, `size`, `radius`, `power`, `speed`, `width` and `count` in `src/config/particles.ts`. The last field is the number of concurrent waves. |
| Change colours or fonts | Edit `src/styles/tokens.css` for the palette, gutters, header height, font URLs and family variables. The metallic shader, particle palette, project accents and chart series have their own colours. Update the matching preload in `index.html` if replacing Pinyon Script. |
| Change the intro | The name and role come from `profile.ts`. Edit the year and button copy in `Opening.tsx`. Set `motion.intro` in seconds. `sceneDelay`, `slash`, `fade` and `idle` use milliseconds. |
| Toggle features | `src/config/site.ts` → `features.intro`, `sword`, `particles`, `models`, `smooth`, `music` and `github`. The `sections` array controls the menu. |

## Architecture and interaction

- **Layers** follow the root stacking order. Canvas 1, document 2, desktop audio 56, navigation 60, compact phone audio 65, skip link 80 within the header, menu, intro and viewer 90, wipe 101, moving cover 102, grain 110, cursor and slash 120. Non-interactive foreground effects ignore pointer events.
- **State** lives in `src/store.ts`. `useSite` and `set` handle entry, current case, selected index, loaded textures, scene readiness, menu, viewer picture, cursor mode and audio flags. `input` holds pointer coordinates, velocity, bass, model phase and recent waves. These values mutate without re-rendering React every frame.
- **Pointer and waves** use viewport CSS pixels. Pointer movement updates the blade spring, contextual chip and magnet. Press, release, travel, transitions and the footer call `ripple`. The shader receives each origin, timestamp and strength. The hotspot stays pinned to the pointer for actions and presses. Touch has the slash effect without the blade.
- **Scroll and routing** use one GSAP ticker to pass milliseconds to Lenis and one ScrollTrigger update path. Sticky CSS frames hold models and galleries. ScrollTrigger updates phase and active project. `route()` matches `#work/<slug>`. Entering a case saves the scroll position in history. Returning restores it. Menu links and case changes share `wipe`. Escape dismisses the current overlay before the case.
- **Graphics** use one persistent fixed React Three Fiber canvas. A disposable capability check releases its test context. The stage loads after first paint. On a software renderer, the still remains until the first interaction or a deep link. Software rendering uses 0.8 DPR without antialiasing to reduce CPU work. The hero mesh follows the bounds of `#sculpture` and device meshes follow `#model`. An observer loads the devices near the work section. Dust uses a GPU point cloud and shortens its draw range under sustained load. DPR is capped at 1.5. The scene pauses in hidden tabs. Reduced motion or missing WebGL uses stills and skips the stage.
- **Sound** starts on an explicit user gesture. Both players control one media element. On desktop the audio pill folds into the left margin below the hero. On phones the controls share the header. The Web Audio analyser feeds the small equaliser and the shader's bass uniform. The gain stage manages fade and volume. `ember-mute` persists locally. Focus the compact player for Space and left/right five-second seeks. The labelled range controls also accept arrow keys.
- **GitHub** uses REST data cached for six hours in local storage, with the checked-in snapshot on failures. The heatmap comes from the snapshot. The language bar counts repositories by primary language. The current REST loader requests the latest 100 public repositories.

## Content review

There are three marked source locations.

- [ ] `src/data/projects.ts` near line 32 · **TODO_REPLACE** · Confirm optional team credits, public source links and project dates. Both years describe the 2026 previews. Unconfirmed GitHub URLs and team details are omitted.
- [ ] `src/data/quotes.ts` line 1 · **TODO_REPLACE** · Check the ten supplied quotations and author attributions before publication.
- [ ] `src/data/tracks.ts` near line 13 · **TODO_REPLACE** · Keep the two original instrumental placeholders or replace them with music you have permission to distribute.

The résumé is a draft assembled from the portfolio's existing information. Review the project descriptions, current availability and first-person copy before publishing. There is one supplied certificate, so a multi-item carousel is only visible after additional credentials are added.

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| The blade misses the pointer | The supplied image measures 326 × 320. Its tip is near (12, 312), giving centre-relative `SWORD_TIP_OFFSET` of (−151, 152). Set `SWORD_NATURAL_ANGLE_DEG` to the hilt-to-tip direction clockwise from positive X in screen coordinates. Tune `SWORD_SIZE` and `spring` separately. A different silhouette needs an updated `steel` clip path and edge stroke in Sword.tsx. For a transparent replacement, remove the clip and original outline. |
| The blade is absent | Move a mouse over the page. Keyboard input, a coarse pointer, reduced motion or a disabled sword restores native controls. |
| Particles or models are missing | Check the feature flags, reduced-motion setting, browser WebGL2 support and hardware acceleration. Restore the tab to the foreground. Check public texture paths and refresh after changing shader constants. Device code loads near the showcase. |
| Scroll and animations drift | Use a single ticker and avoid adding another Lenis RAF. Check sticky parents for overflow. After changing content height, refresh ScrollTrigger and resize Lenis after layout, as in `land` in Navigation.tsx. |
| Intro no longer appears | Use the bare root in a fresh tab session or remove `ember-entered` from session storage and reload without a hash. |
| Music is silent | Press Play, then check mute and volume. Verify the file loads over HTTP. The local MP3 is available through the dev server only. For preview, check `dist/audio/` and the production entries. |
| GitHub looks old | Run `npm run refresh:github`, then rebuild. Remove the relevant `public-profile:<username>` cache key for a fresh REST request. Rate limits leave the saved snapshot visible. |
