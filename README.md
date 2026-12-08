# Tri-State Disc Golf Association Website

Astro-powered, content-driven website for the Tri-State Disc Golf Association, serving disc golf across Massachusetts, Vermont, and New Hampshire. Originally built for the [Keene Disc Golf Club](https://keenedgc.github.io/). Thanks to Kokanee Disc Golf Club.

## Quick Start

```bash
npm install
npm run dev
npm run build
```

Then open `http://localhost:4321`.

The site is deployed as a static build to GitHub Pages and includes:
- Association pages and announcements
- Local course directory with course record boards
- Tri-State Series schedule and division standings, pulled from the leaderboarder API
- Recurring league next-occurrence logic
- Sveltia CMS admin editing at `/admin`

## Tech Stack

- [Astro 5](https://astro.build/)
- TypeScript (strict config)
- Tailwind CSS + typography plugin
- Markdown content via Astro content collections
- Sveltia CMS (GitHub backend)

## Project Structure

```text
.
├─ .github/workflows/deploy.yml      # CI + GitHub Pages deployment
├─ public/
│  ├─ admin/                         # Sveltia CMS app + config
│  └─ images/                        # Static assets and uploads
├─ scripts/
│  ├─ qa-content.sh                  # Content QA checks (CI uses this)
│  └─ bear_tags_to_obsidian_folders.py
├─ src/
│  ├─ components/
│  │  ├─ series/SeriesSeason.astro       # Series season view (schedule + standings previews)
│  │  └─ widgets/                    # Homepage sections/widgets
│  ├─ content/                       # Markdown content
│  │  ├─ courses/
│  │  ├─ news/
│  │  ├─ sections/
│  │  ├─ site/
│  │  ├─ clubs/
│  │  └─ socials/
│  ├─ config/
│  │  ├─ site.ts                     # Site name, menu, links, email, tour API URL
│  │  └─ theme.mjs                   # Color palette (edit colors here)
│  ├─ layouts/BaseLayout.astro
│  ├─ pages/                         # Routes
│  ├─ utils/series.ts                  # Series API fetching + formatting helpers
│  ├─ styles/tailwind.css
│  └─ content.config.ts              # Collection schemas
├─ astro.config.mjs
├─ tailwind.config.mjs
└─ package.json
```

## Requirements

- Node.js 20+ recommended
- npm 10+

## Local Development

Install dependencies:

```bash
npm install
```

Start dev server:

```bash
npm run dev
```

Open:
- Site: `http://localhost:4321`
- Admin/CMS: `http://localhost:4321/admin/` (serves `public/admin/index.html`)

## Build and Preview

Production build:

```bash
npm run build
```

Preview the static output:

```bash
npm run preview
```

## npm Scripts

From `package.json`:

- `npm run dev` — Astro dev server
- `npm run start` — alias for `dev`
- `npm run build` — `astro check && astro build`
- `npm run preview` — serve built output
- `npm run astro -- <args>` — run Astro CLI directly

## Content Model

Defined in `src/content.config.ts`:

- `site` — top-level static page content
- `sections` — list page headers/descriptions
- `news` — announcements/posts
- `courses` — local course directory
- `clubs` — local clubs and course memberships (`type: club` or `course-membership`), each with name, location, Facebook, website, and sign-up link; listed in two sections on the Clubs page
- `socials` — local club/course social links (footer)

## Tri-State Series

The Series pages are built from the leaderboarder API. The index URL is `tourApiURL` in `src/config/site.ts`:

```
https://evankkerns.github.io/leaderboarder/api/tours/tri-state/index.json
```

The index lists every season. Each season and division file is found by following the relative `standings` paths in it, so new seasons and divisions appear automatically on the next build.

| Route | Content |
| --- | --- |
| `/series/` | The most recent season (seasons are sorted by `id`, newest first) |
| `/series/<season>/` | One season: the schedule (season `events`), All players and Women top 5 beside it, then a top-5 preview for each rating division and state |
| `/series/<season>/standings/` | Full standings for the season, with Division, State, and Gender filters and player search. Filters are kept in the URL (`?division=gold&state=vt&gender=women`) so a view can be shared. Each player row expands to show location, rating, PDGA number, and counted rounds. Rounds with `isUnofficial: true` show in italics with an "Unofficial" tag. |

The API still names it "Tri-State Tour"; the site shows `seriesName` from `src/config/site.ts` instead.

Filters work on the season's overall `standings` (every player), re-ranked within the view:
- **Division**: the rating divisions, from each player's `divisions` codes.
- **State**: Massachusetts, Vermont, or New Hampshire from `stateProv`; anyone else with a known location (including outside the US) is Other. Players with no location only appear when State is All.
- **Gender**: from each player's PDGA `gender`.

Each season stands on its own: no page combines results from different seasons.

The homepage **Next Event** card shows the next dated event on the Series schedule, reaching into the next season once the current one is over. Events without a `startDate` are skipped. The build includes the next few events, and a small script shows the first that hasn't ended (Eastern time), so the card stays right between builds.

Players link to `https://www.pdga.com/player/<pdgaNum>` and events link to `https://www.pdga.com/tour/event/<eventId>`.

**Data is fetched at build time.** The site shows standings as of its last build, so rebuild (push, or re-run the deploy workflow) after the API updates. If the API can't be reached, the build still succeeds and the pages say the standings aren't available.

## Styling and Branding

### Changing the colors

All site colors live in one file: **`src/config/theme.mjs`**. Edit the hex values there and every page updates.

Colors are named by role, not hue, so you can swap colors without renaming anything. Use them as Tailwind classes with the `brand-` prefix (for example `bg-brand-primary`, `text-brand-secondary`, `bg-brand-accent/10`).

| Key | Current color | Used for |
| --- | --- | --- |
| `primary` | Slate gray `#334155` | Title banners, footer, headings, active nav |
| `secondary` | Blue `#1F6FB5` | Links, info tags |
| `accent` | Green `#2F855A` | Buttons, calls to action, link hover |
| `accent-light` | Light green `#9AE6B4` | Link hover on dark backgrounds |
| `ink` | Dark slate `#1E293B` | Nav links, strong text |
| `muted` | Light slate `#E2E8F0` | Tag backgrounds, image placeholders |
| `surface` | Near white `#F1F5F9` | Hero background, light text on dark |
| `border` | `#CBD5E1` | Card and panel borders |
| `background` | `#F8FAFC` | Page background |

The browser `theme-color` meta tag reads `primary` automatically. Two static files need a manual update when colors change:
- `public/site.webmanifest` (`theme_color`, `background_color`)

The logo is `public/images/tri-state-logo.png` (`logo` in `src/config/site.ts`). The tab icons (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`) and home-screen icons (`apple-touch-icon.png`, `android-chrome-*.png`) in `public/` are made from it, trimmed and centered on white so the line art shows on dark tab bars and home screens. Regenerate them if the logo changes.

### Other styling

- Tailwind config: `tailwind.config.mjs` (loads the palette)
- Global styles: `src/styles/tailwind.css`
- Fonts loaded in `src/layouts/BaseLayout.astro`:
  - Barlow Condensed (display)
  - Source Sans 3 (body)


## Admin / CMS

Sveltia CMS is hosted from `public/admin/index.html` with config in `public/admin/config.yml`.

Current backend uses GitHub:
- `backend.name: github`
- `backend.repo`: `tristatediscgolf/tristatediscgolf.github.io`
- `backend.branch`: `main`
- `backend.base_url`: not set yet; add a Cloudflare Worker auth endpoint to enable GitHub OAuth sign-in

If your repo, branch, or auth endpoint changes, update `public/admin/config.yml`.

## Content QA Checks

Run locally:

```bash
./scripts/qa-content.sh
```

What it checks:
- Placeholder URLs in config/content
- Required front matter fields

CI runs this script before building.

Implementation detail:
- Script supports `rg` when available and falls back to `grep` when not.

## Deployment

Deployment workflow: `.github/workflows/deploy.yml`

It runs on every push to `main`, daily at 12:00 UTC, and from the **Run workflow** button on the Actions tab. The daily run keeps the Series standings and the homepage's Next Event current, since both are fetched and chosen at build time.

Each run:
1. Checks out the code
2. Runs `scripts/qa-content.sh`
3. Builds and uploads the site via `withastro/action@v5`
4. Deploys to GitHub Pages via `actions/deploy-pages@v4`

GitHub may start the daily run a few minutes late. In a public repo, GitHub turns scheduled runs off after 60 days with no commits; re-enable the workflow on the Actions tab if that happens.

Domain settings:
- The site publishes at `https://tristatediscgolf.github.io/`. GitHub serves that address because the repo is named `tristatediscgolf.github.io`.
- In repo Settings → Pages, set Source to **GitHub Actions**.
- `public/.nojekyll` included for Pages compatibility

To move to a custom domain later, update `site` in `astro.config.mjs`, `site_url` in `public/admin/config.yml`, add a `public/CNAME` file, and set the custom domain in Settings → Pages.

## Active Routes

- `/`
- `/about/`
- `/clubs/` (with `/contact/` redirect)
- `/leagues/`
- `/courses/` (every course on one page; `/courses/#<course>` jumps to one) and `/courses/[course]/records/[format]/`
- `/series/`, `/series/[season]/`, `/series/[season]/standings/` (filters in the query string: `?division=gold&state=vt&gender=women`)
- `/news/` and `/news/[slug]/`
- `/admin` (`/admin/index.html`)

## Notes for Maintainers

- There is no membership page. The volunteer route was intentionally removed from `src/pages/`; `src/content/site/volunteer.md` remains for editorial history.
- Local courses are run by their own clubs, towns, or owners. Course pages should credit them.
- Footer/navigation links should stay aligned with actual route availability.
- `siteConfig.email` in `src/config/site.ts` is blank, which hides email links. Add an address to show them.

## Troubleshooting

### Build passes locally but fails in CI

- Run `./scripts/qa-content.sh` locally first
- Check missing/invalid front matter in `src/content/**`
- Ensure no placeholder values remain

### `/admin` path behavior

`/admin/index.html` is served directly from `public/admin/index.html`.

## License

No explicit license file is currently included in this repository.
