# ruthgyeul.xyz

Personal site of Jaeah Lee, written as an API reference. It has two pages:

- **`/`**: a short landing page with a headline, a live API console, headline
  numbers, the areas I work in and a link to the reference.
- **`/docs`**: the API reference. Each resource (profile, experience, projects,
  awards, stack, education, github, contact) gets a section that pairs readable
  documentation with the JSON the endpoint returns.

The JSON on screen is not a mock. Every resource is also served at
`/api/v1/<resource>`.

The site is in **English** (`/`, `/docs`) and **Korean** (`/ko`, `/ko/docs`).
See [Languages](#languages).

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
│   ├── proxy.ts                     # locale routing: prefixes, first-visit redirect
│   ├── app/
│   │   ├── [lang]/                  # one copy of every page per locale
│   │   │   ├── layout.tsx           # <html lang>, metadata, JSON-LD, no-flash theme script
│   │   │   ├── page.tsx             # / and /ko landing
│   │   │   ├── docs/page.tsx        # /docs and /ko/docs API reference
│   │   │   ├── error.tsx            # 500
│   │   │   └── opengraph-image.tsx, twitter-image.tsx
│   │   ├── global-not-found.tsx     # 404, in the language of the URL
│   │   ├── api/v1/route.ts          # resource index
│   │   ├── api/v1/[resource]/       # one JSON endpoint per resource (?lang=)
│   │   ├── api/github/route.ts      # live GitHub data (public repos only)
│   │   ├── sitemap.ts               # every page in every locale, with hreflang
│   │   ├── fonts.ts                 # IBM Plex + Pretendard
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
│       ├── content/                 # ← all site copy and data
│       │   ├── shared.ts            # language-neutral data: URLs, dates, stacks, tags
│       │   ├── dictionary.ts        # the shape every language's copy must have
│       │   ├── locales/en/, ko/     # copy per language, one file per section
│       │   └── index.ts             # getContent(locale): shared data + one dictionary
│       ├── i18n/                    # locale config, routing, negotiation, formatting
│       ├── api/resources.ts         # resource registry: payload builders for /api/v1 and /docs
│       ├── api/locale.ts, response.ts # ?lang parsing, Content-Language + caching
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

Everything shown on the site comes from [`src/lib/content/`](src/lib/content):

- [`shared.ts`](src/lib/content/shared.ts) holds what is the same in every
  language: URLs, dates, stacks, tags, ranks. Each entry has a stable `id`.
- [`locales/<lang>/`](src/lib/content/locales) holds the words: profile, bio,
  project summaries, award titles, roles, landing copy and UI labels, keyed by
  the same ids.

To add a project, award or role, add it to `shared.ts`, then add its copy to
every language under `locales/`. The dictionaries are typed by id, so the build
fails until each language has it. No component changes are needed.

- **Resources**: [`src/lib/api/resources.ts`](src/lib/api/resources.ts) maps
  content to API payloads. Each entry there becomes an `/api/v1` endpoint, a
  `/docs` section, a command-palette entry and a link in the landing callout.
- **Projects**: link only **public** repositories or organizations. Private
  repositories must never appear on the site.
- **Live GitHub data**: `/api/github` lists public, non-fork repositories only.
  `selectPublicOwnedRepos` in `src/lib/github.ts` enforces this, so a future
  switch to an authenticated token cannot leak private repos.

## API

All responses use `{ "success": true, "data": … }`. Add `?lang=ko` to get the
values in Korean; keys are the same in every language, and an unknown `lang`
falls back to English. Responses carry `Content-Language`.

| Endpoint | Description |
| --- | --- |
| `GET /api/v1` | Index of available resources |
| `GET /api/v1/profile` | Name, role, focus, bio, school |
| `GET /api/v1/experience` | Roles and communities |
| `GET /api/v1/projects` | Personal and team projects |
| `GET /api/v1/awards` | Hackathon results |
| `GET /api/v1/stack` | Languages, frameworks, tools, learning |
| `GET /api/v1/education` | Education and programs |
| `GET /api/v1/activities` | Communities and organizing work |
| `GET /api/v1/contact` | Profiles and availability |
| `GET /api/github` | Live GitHub stats, contributions, languages, activity and public repos (cached for 1h) |

The `/api/v1` endpoints are built per request from in-memory content and sent
with `Cache-Control: public, max-age=3600`.

## Languages

English is the default and lives at unprefixed URLs. Korean is served under
`/ko`. `/en/...` permanently redirects to the unprefixed URL.

- **First visit**: a request to an unprefixed URL from a browser whose
  `Accept-Language` prefers Korean is redirected to the `/ko` page. Requests
  with no supported preference (crawlers included) get English.
- **Explicit choice**: the language switcher in the header sets a `locale`
  cookie for a year. That choice wins over the browser language, and a
  prefixed URL (`/ko/...`) is never redirected.
- **SEO**: every page lists its other languages as `hreflang` alternates
  (`x-default` is English), in the page `<head>` and in `sitemap.xml`. Each
  language has its own Open Graph card.
- **Formatting**: dates, numbers, plurals and ordinals use `Intl`, with
  templates such as `{count}` in the dictionaries
  ([`src/lib/i18n/format.ts`](src/lib/i18n/format.ts)).

### Adding a language

1. Add it to `locales` and `localeMeta` in
   [`src/lib/i18n/config.ts`](src/lib/i18n/config.ts).
2. Copy `src/lib/content/locales/en/` to the new code, translate every file and
   register it in `src/lib/content/locales/index.ts`.
3. Run `npm test`. `dictionaries.test.ts` fails on empty strings and on any
   `{placeholder}` that does not match the English source.

Pages, routes, the sitemap, `hreflang` and the switcher pick it up from the
config.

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
  `next/font`. Korean pages use Pretendard (self-hosted from the `pretendard`
  package, loaded only on Korean pages) and `word-break: keep-all`.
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
