# ruthgyeul.xyz — portfolio site

Personal portfolio for Jaeah Lee, built with **Next.js (App Router)**,
**React 19** and **Tailwind CSS v4**, and self-hosted as a long-lived Node server (`next start`) at **ruthgyeul.xyz**.

This lives inside the `Ruthgyeul/Ruthgyeul` GitHub profile repo, under `web/`.
The profile `README.md` and `mainheader.png` at the repo root are unrelated to
this site and are left untouched.

## Why this stack

- **Next.js server build** — run as a persistent Node process behind a reverse
  proxy, managed by systemd (`DefaultWeb.service`). Every page is statically
  prerendered at build time, so the server mostly serves cached HTML.
- **Availability** — systemd keeps the service up (`Restart=always`); putting
  Cloudflare in front adds edge caching + DDoS protection.
- **Scalability** — prerendered pages are cheap to serve; the process can be
  replicated behind the proxy, and a CDN absorbs read traffic.
- **Sustainability** — all content lives in one file (`src/lib/content.ts`), so
  updating the portfolio never requires touching layout code. Fonts are
  self-hosted (no Google Fonts CDN dependency at runtime), and security headers
  are set in `next.config.ts`.

## Local development

```bash
cd web
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build (.next)
npm run start      # run the production server (next start) on $PORT (default 3000)
npm run typecheck  # tsc --noEmit
npm run lint       # eslint . (flat config, eslint.config.mjs)
npm test           # vitest unit tests (src/lib/*.test.ts)
```

## Project layout

```
web/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # <html>, metadata/SEO, self-hosted fonts (Inter, IBM Plex Mono)
│   │   ├── page.tsx            # server component that composes the sections
│   │   ├── not-found.tsx       # 404 page
│   │   ├── error.tsx           # client error boundary → 500 page
│   │   ├── api/github/route.ts # live GitHub data proxy (public repos only)
│   │   ├── sitemap.ts          # /sitemap.xml
│   │   └── globals.css         # Tailwind v4 design tokens + base styles
│   ├── components/
│   │   ├── sections/           # Hero, Skills, Experience, Projects, OpenSource, Awards, Education
│   │   ├── github/             # stats, contribution graph, language bar, activity, repo card
│   │   ├── ui/                 # Container, Section, Card, Chip, ButtonLink, icons, …
│   │   ├── SiteHeader.tsx      # sticky header + mobile menu
│   │   ├── SiteFooter.tsx      # contact section + footer
│   │   └── CommandPalette.tsx  # ⌘K / Ctrl-K palette
│   ├── hooks/                  # useGithubData, useCommandPalette, useActiveSection, …
│   └── lib/
│       ├── content.ts          # ← EDIT THIS to change any site copy/data
│       ├── format.ts           # date / count / contribution label formatters
│       ├── github.ts           # pure GitHub parsing + public-repo filtering
│       ├── github-types.ts     # /api/github payload types (shared by route + client)
│       ├── palette.ts          # command-palette items
│       └── theme.ts            # runtime-only colors (heat shades, language dots)
├── next.config.ts              # server config + security headers
└── public/                     # favicon.svg, robots.txt
```

### Updating content

Everything shown on the page is defined in
[`src/lib/content.ts`](src/lib/content.ts) as plain English data: bio, skills,
tools, projects, awards, experience, education, links, section headings and UI
labels. Add an award, a role or a project by appending to the relevant array.
No component changes are needed.

- **Sections**: `navSections` drives the header, the mobile menu and the
  command palette. To add a section, add an entry there, then add its component
  to `src/app/page.tsx`.
- **Projects**: only link **public** repositories or organizations. Private
  repositories must never appear on the site.
- **Live GitHub data**: `/api/github` lists public, non-fork repositories only.
  `selectPublicOwnedRepos` in `src/lib/github.ts` enforces this, so a future
  switch to an authenticated token cannot leak private repos.

### Design system

- Refined dark theme. Use the semantic tokens in `globals.css` (`bg`,
  `surface`, `line`, `fg`, `fg-muted`, `brand`, `success`, …), never raw hex
  values in components.
- Build UI from the primitives in `src/components/ui/`.
- Mobile first: every layout starts single-column and must not scroll
  horizontally at 360px. Touch targets are at least 44px tall.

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

> **Important:** `next start` needs a **server build**, not a static export.
> `npm run build` must run and produce `.next/` before `npm run start`.

### Update the deployed site

From the app directory on the server (`/home/ruthgyeul/Web/DefaultWeb/web`):

```bash
git pull
npm ci
npm run build
sudo systemctl restart DefaultWeb
```

Check it came up cleanly:

```bash
sudo systemctl status DefaultWeb
sudo journalctl -u DefaultWeb.service -n 50 --no-pager
```

The process listens on `PORT` (3000). Front it with your reverse proxy
(nginx / Cloudflare) terminating TLS for `ruthgyeul.xyz` and proxying to
`127.0.0.1:3000`. Only expose the proxy publicly — port 3000 does not need to be
opened in the firewall.

### CI

[`.github/workflows/ci.yml`](../.github/workflows/ci.yml) lints, typechecks,
tests and builds `web/` on every push/PR that touches it, so `main` always builds. It does
not deploy — deployment happens on the server with the steps above.
