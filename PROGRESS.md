# PROGRESS.md

Tracks build progress of the portfolio. See [`CLAUDE.md`](./CLAUDE.md) for project rules.

## Milestones

### 0. Docs & repo
- [x] CLAUDE.md
- [x] PROGRESS.md
- [x] git init + .gitignore + first commit

### 1. Scaffold
- [x] Vite + React 19 + TS
- [x] Tailwind v4, motion, lucide-react, simple-icons, self-hosted fonts (Space Grotesk / Inter / JetBrains Mono)
- [x] `BASE_PATH`-aware `vite.config.ts`

### 2. Design system & layout
- [x] Theme tokens, grid + noise background, ambient glow
- [x] Config files (`site.ts`, `projects.ts`)
- [x] Shared components (Reveal, MaskedLines, Button, SectionLabel, StatusDot, PhoneFrame)
- [x] Navigation (scroll backdrop, active section, mobile menu, Esc, focus trap)
- [x] Custom cursor (desktop fine-pointer only, off for reduced motion)

### 3. Sections
- [x] Hero + phone centerpiece (real dashboard screen, orbits, pointer parallax)
- [x] 01 / About (facts + animated Dart code panel)
- [x] 02 / Selected Work — StockLearn case study + 5-screen strip
- [x] More projects / "More experiments coming soon" tile
- [x] 03 / Toolkit (5 technologies, brand logos, no percentages)
- [x] AI-assisted development + IDEA → SHIP stepper
- [x] 04 / Let's Connect + copy email (with feedback + fallback)
- [x] Footer + back-to-top

### 4. Polish
- [x] Reduced-motion + small-device fallbacks
- [x] Focus states, skip link, semantic landmarks
- [x] SEO + Open Graph (`og-image.png`) + favicon + robots.txt
- [x] Real screenshots (status bar cropped, WebP ~35 KB each)

### 5. Deploy & docs
- [x] GitHub Pages workflow
- [x] README (setup, run, build, deploy, things to replace)

### 6. Verification
- [x] `npm run build` + lint clean
- [x] Visual check desktop 1440 / tablet 768 / mobile 390
- [x] Console clean, links correct, keyboard nav + mobile menu work
- [x] Sub-path build (`BASE_PATH=/portfolio/`) works
- [ ] Test on a real phone after first deploy
- [x] Pushed to https://github.com/Riju5380/portfolio — live at https://riju5380.github.io/portfolio/

### 7. Second project — SIGMA KEY TECH (school parent app)
- [x] Captured 6 screens from the demo account over wireless adb
- [x] Replaced school, student, guardian names, email and phone with fictional ones
- [x] Work section supports multiple case studies (Case 01, 02 … alternating sides)
- [x] "Get it on Google Play" button, credit line, privacy disclaimer
- [x] User reviewed redacted screenshots → committed

### 8. Redesign — "Step into my room" (3D)
- [x] Plan agreed with user: turn-in-place navigation, cozy stylized look, all CV projects, lighter 3D on phones
- [x] three + react-three-fiber + drei, room chunk lazy-loaded (main bundle ~86 KB gzip, room ~306 KB gzip)
- [x] Room built from primitives: window, bed + dream cloud, journey wall, desk + computer, door
- [x] Time of day from the visitor's clock (dawn / day / sunset / night), sun/moon/stars/city lights, `?time=` preview
- [x] Turning: wheel, drag, swipe/flick, ←/→, 1–5; click / Enter walks up to an object; Esc / scroll steps back
- [x] Panels: About + time control, Dreams & hobbies, Journey timeline, project browser (7 tabs incl. Toolbox), Contact
- [x] Content from CV: Guruvo, Abhivo & SIGMA KEY TECH, TFN, StockLearn, FileGuru, MUSEVERSE; school → Astfast journey
- [x] Simple view (no WebGL / reduced motion / user choice), noscript text, new OG image (room at sunset)
- [x] Checked at 1440×900 and 390×844 in all four times of day; build + lint clean
- [x] Dreams → bike riding, games, photography; favourite games shelf + controller by the bed
- [x] TFN description from user (courses, streaming, certificates, paper trading)
- [x] Door: phone number + Download CV (`public/Srijit_Santra_CV.pdf`)
- [ ] User sends updated CV → replace `public/Srijit_Santra_CV.pdf` (and update `site.ts` if facts change)
- [ ] Confirm TFN tech stack (listed: Flutter, AWS CloudFront)
- [ ] Screenshots for Guruvo / Abhivo / FileGuru (redacted) when available
- [ ] Test on a real phone after deploy

## Assets / info to replace later
- StockLearn screenshots in `src/assets/stocklearn/` when the app UI changes
- `public/og-image.png` if you want a different social card
- Add future projects in `src/config/projects.ts`
- Guruvo / Abhivo / FileGuru screenshots (redact names first)

## Ideas / possible next steps
- Code-split `motion` with `LazyMotion` to trim JS (~130 KB gzip now)
- Add a real photo / photography section if desired (none fabricated)

## Log
- 2026-10-12 — Plan approved (GitHub Pages, git with commits). Wrote CLAUDE.md and PROGRESS.md.
- 2026-10-12 — User supplied real StockLearn screenshots → cropped, converted to WebP, used instead of a coded mockup.
- 2026-10-12 — Built all sections. Fixed: masked headlines not revealing, mobile horizontal overflow (code panel), mobile menu collapsed by header backdrop-filter, tablet scroll-cue overlap. Verified at 3 breakpoints, reduced motion, sub-path build. Added Pages workflow + README.
- 2026-10-12 — Pushed to GitHub. Merged the repo's initial commit, removed its Jekyll Pages workflow (it conflicted with the Vite deploy). First Actions deploy succeeded; live site verified (200, no console errors).
- 2026-10-12 — Added SIGMA KEY TECH (Flutter, live on Play, built at Astfast for SIGMAKEY). Screens from demo account, personal details replaced (Demo High School / Arjun Roy / Ananya Roy / Rahul Roy). Awaiting user review before commit.
- 2026-12-01 — Redesigned as a 3D room (user's concept). Node was missing on the Mac → installed via Homebrew. Old sections removed. Tuned lighting per time of day from screenshots; fixed cloud framing, journey string, panel overlap with HUD.
- 2026-12-01 — User feedback: dreams = bike riding / games / photography, game cases (RDR II, TLOU II, RDR) on a shelf, TFN details, phone + CV on the door.
- 2026-12-01 — Merged redesign/3d-room into main and pushed. Pages deploy succeeded; live site, CV download and OG image verified (200), room renders and desk opens projects.
- 2026-12-01 — Feedback round 2: dream icons now sit on the cloud (cloud faces the viewer); original cover art for the game cases (official posters declined: copyright); new full-face helmet + bike key on the hooks; markers are click-icon + label pills (no pulsing dot); door view widened to show the hooks.
- 2026-12-04 — Project deep links for the CV: `/#guruvo`, `/#parent-apps`, `/#tfn`, `/#stocklearn`, `/#fileguru`, `/#museverse` open the simple view scrolled to that project. Each card has a link icon that copies its URL. Type-check and lint pass.
