# Srijit Santra — Portfolio

Personal portfolio for **Srijit Santra**, App Developer at Astfast Infotech (Flutter).

**Step into my room:** the site is a cozy 3D developer's room. Scroll, swipe or drag to turn around; click an object to
walk up to it.

- **Window**: about me. The sky and the room's light follow the visitor's own clock (dawn, day, sunset or night).
- **Bed**: dreams and hobbies.
- **Journey wall**: school, university and work.
- **Desk**: the computer opens a project browser.
- **Door**: thank you, plus contact links.

A **Simple view** shows the same content as a normal page.

Built with React 19, TypeScript, Vite, Tailwind CSS v4, three.js via React Three Fiber + drei, Motion, lucide-react and simple-icons.

## Run locally

Requires Node.js 20+.

```bash
npm install
npm run dev       # http://localhost:5173
```

## Build

```bash
npm run build     # type-checks, then outputs static files to dist/
npm run preview   # serves dist/ at http://localhost:4173
npm run lint
```

## Deploy — GitHub Pages

1. Push this folder to a GitHub repository (e.g. `Riju5380/portfolio`) on the `main` branch.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` runs `.github/workflows/deploy.yml`, which builds and publishes the site.

The workflow sets the correct base path automatically:
- repo named `Riju5380.github.io` → `https://riju5380.github.io/`
- any other repo name → `https://riju5380.github.io/<repo>/`

`VITE_SITE_URL` (used for canonical / Open Graph URLs) is also set by the workflow. For local builds it
comes from `.env` — update it if you deploy elsewhere.

To test a sub-path build locally:

```bash
BASE_PATH=/portfolio/ npm run build && npx vite preview --base /portfolio/
```

### Other hosts
- **Vercel / Netlify:** import the repo; build command `npm run build`, output directory `dist`.
  No base path needed. Set `VITE_SITE_URL` to your domain in the project's environment variables.

## Editing content

| What | Where |
|---|---|
| Name, about, dreams, hobbies, journey, skills, links | `src/config/site.ts` |
| Projects on the computer | `src/config/projects.ts` |
| Screenshots | `src/assets/stocklearn/`, `src/assets/sigmakey/` |
| Room layout, camera stops | `src/room/layout.ts` |
| Furniture | `src/room/scene/*.tsx` |
| Day/night colours | `src/room/envState.ts` |
| UI colors, fonts | `src/index.css` (`@theme`) |

Preview a time of day with `?time=dawn`, `?time=day`, `?time=sunset` or `?time=night`.
| Page title, description, social preview | `index.html`, `public/og-image.png` |
| Favicon | `public/favicon.svg` |

### Adding a project
Add an object to the `projects` array in `src/config/projects.ts`. It appears as a new app on the computer
(and on the monitor's desktop) and in the simple view.

### Replacing screenshots
Screens are 728×1520 WebP files with the phone status bar cropped off. To swap one, replace the file
with the same name, or add a new file and reference it in `projects.ts`.

```bash
# crop the status bar (80px here) and convert to WebP
cwebp -q 80 -crop 0 80 728 1520 input.jpg -o src/assets/stocklearn/01-dashboard.webp
```

## Things you may want to replace later
- `public/og-image.png` — social preview card (the room at sunset)
- StockLearn screenshots in `src/assets/stocklearn/` when the app UI changes
- `VITE_SITE_URL` in `.env` once the final URL is known
- Add more projects to `projects.ts` as they're ready
- Screenshots for Guruvo, Abhivo and FileGuru (redact names first)
