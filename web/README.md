# ruthgyeul.xyz

Personal site of Jaeah Lee, written as an API reference. It has two pages:

- **`/`**: a short landing page with a headline, a live API console, headline
  numbers, the areas I work in and a link to the reference.
- **`/docs`**: the API reference. Each resource (profile, experience, projects,
  awards, stack, education, github, contact) gets a section that pairs readable
  documentation with the JSON the endpoint returns.

The JSON on screen is not a mock. Every resource is also served at
`/api/v1/<resource>`.

Built with **Next.js (App Router)**, **React 19**, **Tailwind CSS v4** and
**TypeScript**. Light and dark themes, responsive from 360px. Self-hosted as a
long-lived Node server (`next start`).

This lives inside the `Ruthgyeul/Ruthgyeul` GitHub profile repo, under `web/`.
The profile `README.md` and `mainheader.png` at the repo root are unrelated to
this site.

## Local development

```bash
cd web
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build (.next)
npm run start      # production server on $PORT (default 3000)
npm run typecheck  # tsc --noEmit
npm run lint       # eslint (flat config, eslint.config.mjs)
npm test           # vitest unit tests (src/lib/**/*.test.ts)
```

## Project layout

```
web/
├── src/
│   ├── app/
│   │   ├── layout.tsx               # <html>, metadata, fonts, no-flash theme script
│   │   ├── page.tsx                 # / landing
│   │   ├── docs/page.tsx            # /docs API reference
│   │   ├── api/v1/route.ts          # resource index
│   │   ├── api/v1/[resource]/       # one static JSON endpoint per resource
│   │   ├── api/github/route.ts      # live GitHub data (public repos only)
│   │   ├── not-found.tsx, error.tsx # 404 / 500
│   │   ├── sitemap.ts, opengraph-image.tsx, twitter-image.tsx
│   │   └── globals.css              # design tokens (light/dark) + base styles
│   ├── components/
│   │   ├── landing/                 # Hero, ApiConsole, StatsRow, WorkAreas, DocsCallout
│   │   ├── docs/                    # DocsNav, EndpointSection, resource sections
│   │   ├── github/                  # stats, contribution graph, languages, activity, repos
│   │   ├── layout/                  # TopNav, PageFooter, SkipLink
│   │   ├── ui/                      # Container, Card, Chip, ButtonLink, CodePanel, icons, …
│   │   ├── CommandPalette.tsx       # ⌘K / Ctrl-K palette
│   │   └── ThemeToggle.tsx
│   ├── hooks/                       # useTheme, useGithubData, useCommandPalette, …
│   └── lib/
│       ├── content.ts               # ← all site copy and data
│       ├── api/resources.ts         # resource registry: payload builders for /api/v1 and /docs
│       ├── api/preview.ts           # trims long payloads for on-page examples
│       ├── json.ts                  # JSON tokenizer for syntax highlighting
│       ├── stats.ts                 # landing numbers derived from content
│       ├── github.ts                # GitHub parsing + public-repo filtering
│       ├── theme-mode.ts            # theme storage key, resolver, init script
│       ├── site.ts                  # canonical URL
│       └── og.tsx                   # social card image
├── next.config.ts                   # server config + security headers (CSP, HSTS, …)
└── public/                          # favicon, icons, manifest, robots.txt
```

## Content

Everything shown on the site comes from
[`src/lib/content.ts`](src/lib/content.ts): profile, bio, skills, tools,
projects, awards, experience, education, links, landing copy and UI labels. To
add a project, award or role, append it to the matching array. No component
changes are needed.

- **Resources**: [`src/lib/api/resources.ts`](src/lib/api/resources.ts) maps
  content to API payloads. Each entry there becomes an `/api/v1` endpoint, a
  `/docs` section, a command-palette entry and a link in the landing callout.
- **Projects**: link only **public** repositories or organizations. Private
  repositories must never appear on the site.
- **Live GitHub data**: `/api/github` lists public, non-fork repositories only.
  `selectPublicOwnedRepos` in `src/lib/github.ts` enforces this, so a future
  switch to an authenticated token cannot leak private repos.

## API

All responses use `{ "success": true, "data": … }`.

| Endpoint | Description |
| --- | --- |
| `GET /api/v1` | Index of available resources |
| `GET /api/v1/profile` | Name, role, focus, bio, school |
| `GET /api/v1/experience` | Roles and communities |
| `GET /api/v1/projects` | Personal and team projects |
| `GET /api/v1/awards` | Hackathon results |
| `GET /api/v1/stack` | Languages, frameworks, tools, learning |
| `GET /api/v1/education` | Education and programs |
| `GET /api/v1/contact` | Profiles and availability |
| `GET /api/github` | Live GitHub stats, contributions, languages, activity and public repos (cached for 1h) |

The `/api/v1` endpoints are generated at build time and served as static files.

## Design system

- Semantic color tokens live in `globals.css` (`bg`, `surface`, `line`, `fg`,
  `fg-muted`, `brand`, `success`, `code-*`, `heat-*`, …), with light values on
  `:root` and dark values on `:root[data-theme="dark"]`. Components use tokens,
  never raw hex values.
- The theme follows the system setting until the visitor picks one with the
  toggle. That choice is stored in `localStorage` (`theme`). An inline script
  sets `data-theme` before first paint, so the page never flashes the wrong
  theme.
- Code panels stay dark in both themes.
- Type: IBM Plex Sans for text, IBM Plex Mono for code, both self-hosted via
  `next/font`.
- Mobile first: no horizontal scrolling at 360px, and touch targets at least
  44px.

## Deploying (self-hosted)

The site runs on the server as a systemd service. The unit
(`/etc/systemd/system/DefaultWeb.service`) runs `npm run start` from the app
directory:

```ini
[Service]
Type=exec
User=ruthgyeul
WorkingDirectory=/home/ruthgyeul/Web/DefaultWeb/web
Environment=NODE_ENV=production
Environment=PORT=3000
ExecStart=/usr/bin/npm run start
Restart=always
RestartSec=3
```

> `next start` needs a **server build**, not a static export. Run
> `npm run build` to produce `.next/` before `npm run start`.

To update the deployed site, run this from the app directory on the server:

```bash
git pull
npm ci
npm run build
sudo systemctl restart DefaultWeb
```

```bash
sudo systemctl status DefaultWeb
sudo journalctl -u DefaultWeb.service -n 50 --no-pager
```

The process listens on `PORT` (3000). Front it with a reverse proxy (nginx /
Cloudflare) that terminates TLS for `ruthgyeul.xyz` and proxies to
`127.0.0.1:3000`. Only the proxy is exposed publicly.

## CI

[`.github/workflows/ci.yml`](../.github/workflows/ci.yml) lints, typechecks,
tests and builds `web/` on every push and pull request that touches it. It does
not deploy. Deployment happens on the server with the steps above.
