# CLAUDE.md — Srijit Santra Portfolio

Personal portfolio for **Srijit Santra** (Mobile App Developer at Astfast Infotech — Flutter).
Visual direction (since 2026-12): **"Step into my room"** — a cozy, stylized 3D developer's room. The visitor
stands in the middle and turns left/right through five stops; clicking an object walks up to it and opens a panel.

| Stop | Object | Content |
|---|---|---|
| 1 | Window | About me + the sky/room lighting follows the **visitor's local time** (dawn / day / sunset / night) |
| 2 | Bed | Dream cloud: bike riding, playing games, photography; favourite games (RDR II, TLOU Part II, RDR) as cases on a wall shelf; controller on the blanket |
| 3 | Journey wall | Framed cards: school → university → internship → Astfast |
| 4 | Desk | Computer → project browser ("srijit@room: ~/projects"), skills as sticky notes |
| 5 | Door | Thank-you hanger + contact: email, phone, Download CV, socials; full-face helmet and bike key on the hooks |

All facts come from the CV. The working copy in the project root is git-ignored; the published copy is
`public/Srijit_Santra_CV.pdf` (Download CV on the door). To update the CV, replace that file, keeping the name.
Progress is tracked in [`PROGRESS.md`](./PROGRESS.md). **Update it after every milestone** (tick items, add a dated log line).

## Stack
- Vite + React 19 + TypeScript, Tailwind CSS v4 (tokens in `src/index.css` `@theme`)
- **three + @react-three/fiber + @react-three/drei** for the room (lazy-loaded chunk `RoomExperience`)
- `motion` for UI animation, `lucide-react` icons, `simple-icons` brand logos, self-hosted `@fontsource-variable/*` fonts

Do not add dependencies without a clear reason. No external model/texture downloads: every 3D object is built from
primitives in code and all in-room text is drawn on `<canvas>` (`src/room/textures.ts`).

## Commands
```bash
npm install
npm run dev        # local dev server
npm run build      # type-check + production build to dist/
npm run preview    # serve dist/ locally
npm run lint       # oxlint
BASE_PATH=/portfolio/ npm run build   # build for a GitHub Pages project sub-path
```
Preview a time of day: `?time=dawn|day|sunset|night` (e.g. `http://localhost:5173/?time=night`).

## Structure
```
src/
  App.tsx              # room vs simple view (WebGL check, reduced motion, saved choice, #simple)
  SimpleView.tsx       # plain scrolling page with the same content
  config/site.ts       # ALL personal info, about, dreams, hobbies, journey, skills, socials — edit here
  config/projects.ts   # projects shown on the computer (order = order in the browser)
  content/             # content components shared by room panels and simple view
  room/
    RoomExperience.tsx # Canvas + HUD + panels + loader
    layout.ts          # room geometry, the five stops, camera poses (target / focusPos / focusLook)
    store.ts           # UI store (focus, active stop, time preview) + `rig` (per-frame camera values) + actions
    CameraRig.tsx      # turning, walking up to objects, walk-in intro, view offset beside panels
    useRoomInput.ts    # wheel / drag / swipe / keyboard → turning
    timeOfDay.ts       # phases + copy (no three import — keep it that way, it's in the main bundle)
    envState.ts        # lighting keyframes over 24h, live `env` object
    textures.ts        # canvas-drawn textures (cards, sticky notes, posters, monitor, city windows…)
    parts.tsx, util.ts # primitives (Box/Cyl/Ball/Sign), seeded random
    art/gameCovers.ts  # (in src/) original game-cover drawings, shared by 3D shelf and panel — no three import
    scene/             # Lights+EnvDriver, Outside (sky, sun/moon, city), Shell (walls, window, clock, shelf), Bed, JourneyWall, Desk, Door, Hotspot+Markers
    Hud.tsx, Panels.tsx
public/                # favicon.svg, og-image.png (room at sunset), robots.txt
```

## Gotchas learned while building
- `three` must stay out of the main bundle: anything imported by `content/` or `SimpleView` must not import three.
- R3F `useFrame` with a priority > 0 takes over rendering — don't use priorities.
- The side panel shifts the picture with `camera.setViewOffset` (CameraRig), so the object sits beside the panel.
- Canvas textures need the web fonts loaded first (`useFontsReady` in RoomExperience).
- Wheel/drag listeners live on the canvas wrapper only; panels are siblings, so scrolling a panel never turns the room.
- In focus mode a deliberate scroll over the room (not the panel) steps back out; swipe = next/previous object.
- Playwright `text=Look around` matches the welcome paragraph, not the button — click by role/position in tests.

## Design tokens
| Token | Value |
|---|---|
| bg / bg-2 / bg-3 | `#100E0D` / `#191614` / `#231F1C` |
| ink / muted | `#F6EFE3` / `#B9AE9D` |
| amber (primary) | `#F2A65A` |
| coral / teal / sky | `#EE6C4D` / `#7FD1C8` / `#8FB4FF` |
| room walls / accent wall | `#E9DFCD` / `#2F4858` |
Overlays use the `.glass` class (warm dark frosted glass) so they read at any time of day.

## Screenshots
StockLearn screens (`src/assets/stocklearn/`) are real, 728×1520 WebP, status bar cropped; figures are simulated.
SIGMA KEY TECH screens (`src/assets/sigmakey/`) come from a demo account with every name replaced
(Demo High School / Arjun Roy / Ananya Roy / Rahul Roy / parent.demo@example.com / +91 90000 00000).
Never add unredacted screenshots of the school apps; never commit account credentials.
Guruvo, Abhivo, FileGuru have no screenshots yet (text cards). TFN blocks screenshots by design — keep it that way.
TFN (user's description): buy trading courses, stream them, finish → certificate; paper trading on real-time data with virtual money. Source is private.

## Content & honesty rules (must follow)
- Never invent employers, qualifications, clients, testimonials, download counts, achievements, or years of experience.
- No skill percentages / proficiency bars. No trophies/awards in the room (none are on the CV).
- Projects: only those in the CV or confirmed by the user (Guruvo, Abhivo & SIGMA KEY TECH, TFN, StockLearn, FileGuru, MUSEVERSE).
- Dreams = bike riding, playing games, photography (user-confirmed). Game covers are ORIGINAL art drawn in
  `src/art/gameCovers.ts` (landscapes + title text). Never use the official box art, logos or game characters —
  they're copyrighted; only use an image the user has rights to.
- StockLearn data is illustrative; keep its "learning/demo, not real trading" disclaimer.
- AI copy: AI assists the workflow; it does not replace engineering judgment.
- No fake functionality: every button must work. No contact form unless wired to a real service.
- Phone number and CV download on the door were approved by the user (2026-12-01).

## Accessibility & motion rules
- The room is opt-out: "Simple view" button, `#simple`, automatic when WebGL is missing, and the default for
  `prefers-reduced-motion` (those visitors can still enter the room; camera moves are then instant).
- Turning the room with the wheel is intentional (user request) — it only happens over the canvas, never over panels.
- Every room action is reachable with the keyboard: HUD buttons, ←/→ (or A/D), 1–5, Enter, Esc. Project list is a tablist with arrow keys.
- Panels move focus to their heading when opened. Visible `:focus-visible` styles everywhere.
- Phones / coarse pointers / ≤4 cores get "lite" mode: no shadows, lower DPR, no pointer parallax.

## Deployment
GitHub Pages via `.github/workflows/deploy.yml` (push to `main`). The workflow passes the Pages base path as
`BASE_PATH`; `vite.config.ts` reads it. In repo Settings → Pages, set Source to **GitHub Actions**.

## Git
Commit at milestones with clear messages. Don't push unless the user asks.
