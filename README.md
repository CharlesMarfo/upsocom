# upsocom — Company Website

The official company website for **upsocom**.

## Services

- **Web development** — modern, responsive websites and web applications
- **Mobile development** — iOS and Android applications
- **Software development** — custom software solutions built for business needs
- **USSD** — Unstructured Supplementary Service Data solutions and integrations
- **AI integration** — artificial intelligence and machine learning embedded into products
- **IT support** — technical support and maintenance for businesses

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org) >= 22
- [pnpm](https://pnpm.io) >= 10
- [PostgreSQL](https://www.postgresql.org/) (local or hosted)

### Install and run locally

```bash
# install dependencies
pnpm install

# configure environment
cp .env.example .env
# edit .env and set DATABASE_URL to your PostgreSQL connection string

# push the schema to your database
pnpm db:push

# (optional) seed the initial admin user
pnpm db:seed

# start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site in your browser.

### Useful commands

| Command                | Description                                    |
| ---------------------- | ---------------------------------------------- |
| `pnpm dev`             | Start the development server                   |
| `pnpm build`           | Create an optimized production build           |
| `pnpm start`           | Serve the production build locally             |
| `pnpm lint`            | Run ESLint to check code quality               |
| `pnpm lint:fix`        | Auto-fix ESLint issues                         |
| `pnpm typecheck`       | Run the TypeScript compiler in strict mode     |
| `pnpm format`          | Format all files with Prettier                 |
| `pnpm format:check`    | Verify formatting without modifying files      |
| `pnpm db:push`         | Push the Drizzle schema to PostgreSQL          |
| `pnpm db:generate`     | Generate Drizzle migrations                    |
| `pnpm db:migrate`      | Apply Drizzle migrations                       |
| `pnpm db:seed`         | Seed the initial admin user                    |
| `pnpm check-all`       | Run lint + typecheck + format + build together |
| `pnpm keep-alive:ping` | Ping the deployed service to keep it awake     |
| `pnpm qr:generate`     | Regenerate `public/qr-upsocom.svg` + `.png`    |

## Content management

Everything on the public site can be edited from the admin dashboard at `/cmd-panel` (sign in
with the credentials from `ADMIN_EMAIL` / `ADMIN_PASSWORD`).

- **Blog** — `/cmd-panel/blog` writes Markdown posts (rendered with `react-markdown`), supports
  drafts, cover images, publish/unpublish, and automatic unique slugs. Published posts appear at
  `/blog` and `/blog/[slug]`.
- **Environment variables** — `/cmd-panel/environment` is a private, admin-only store for `.env`
  snippets. Values are never read by public pages and are only returned to signed-in admins.
  They are stored as plain text in the database, so keep database and admin access secure.
- **Everything else** — site settings, page heroes, projects, services, team, and footer/social
  links live in the same dashboard.

## Caching & error handling

- **Cache Components** are enabled (`cacheComponents: true` in `next.config.ts`). Public data
  readers in `lib/` use `"use cache"`, `cacheLife()`, and `cacheTag()`.
- Server actions invalidate the exact tags they touch with `updateTag()` (see
  `lib/cache-tags.ts`), so edits appear immediately without rebuilding.
- Public data functions degrade gracefully to built-in content when the database is unreachable;
  failed queries are logged with `lib/errors.ts` instead of crashing the page.
- Form actions return a typed `ActionState` so validation errors show inline.
- Route-level `error.tsx`, `loading.tsx`, and `not-found.tsx` boundaries cover the public site and
  the admin dashboard.

## QR codes

The site ships a **stable QR destination** so a printed code never has to change:

- `GET /qr` redirects to the home page (with `utm_source=qr&utm_medium=print`). Point the QR here,
  then change the redirect later if the landing page moves.
- `GET /api/qr` generates a QR on demand. Examples:
  - `/api/qr` — SVG of the canonical `siteConfig.url` + `/qr`
  - `/api/qr?format=png&size=1024&download=1` — downloadable PNG
  - `/api/qr?url=https://example.com/contact` — QR for any absolute URL
  - Optional: `ec=l|m|q|h` (error correction, default `h`), `margin=0–16`, `dark`/`light` hex colors.
- `public/qr-upsocom.svg` and `public/qr-upsocom.png` are pre-generated print assets.

The canonical origin comes from `NEXT_PUBLIC_SITE_URL` (falling back to
`https://upsocom.vercel.app`). It is used by metadata, `sitemap.xml`, `robots.txt`, and the QR
generator, so switching domains is a one-variable change:

```bash
NEXT_PUBLIC_SITE_URL=https://upsocom.vercel.app
```

Regenerate the static files after changing the domain:

```bash
pnpm qr:generate
# or point at anything
QR_URL=https://example.com/qr pnpm qr:generate
```

Printing tips: keep dark modules on a light background, leave a quiet zone of at least 4 modules,
use error correction `H` when adding a logo, and always test with an iPhone and an Android device.

### Moving from `upsocom.vercel.app` to a custom domain

Until `upsocom.com` resolves and has HTTPS, **do not print QR codes that encode it** — scans would
fail. The safe order is:

1. Add the domain in Vercel → Project → Settings → Domains, then set it as the production domain.
2. Verify `https://upsocom.com` loads over mobile data.
3. Set `NEXT_PUBLIC_SITE_URL=https://upsocom.com` in Vercel and redeploy (env vars are baked into
   the build for `NEXT_PUBLIC_*`, so a redeploy is required).
4. Run `pnpm qr:generate` and replace the printed assets if you had already printed codes.
5. Keep the `upsocom.vercel.app` domain attached, and optionally add a host redirect so old
   `*.vercel.app` links and QR codes forward to the new domain.

If you print codes **before** buying the domain, encode the current
`https://upsocom.vercel.app/qr` and keep that domain attached after the migration.

## Deploying to Render

Render spins down a Free web service after 15 minutes without inbound traffic. The next request wakes it, but that takes about a minute. For a truly always-on service, upgrade the Render service to a paid compute plan.

This repo includes a lightweight keep-alive setup:

- `GET /api/keep-alive` returns a fast `200` response without touching the database.
- `.github/workflows/keep-alive.yml` calls that endpoint every 10 minutes (and can be run manually from the Actions tab).

Setup:

1. Deploy the service with build command `npm ci && pnpm build` and start command `pnpm start`. Set the usual app env vars (`DATABASE_URL`, `AUTH_SECRET`, etc.) in Render.
2. Add a GitHub repository secret named `RENDER_URL` set to your Render service URL, e.g. `https://your-service.onrender.com` (no trailing slash).
3. The scheduled workflow will then keep the service warm. GitHub can pause scheduled workflows after 60 days of repository inactivity; re-enable them from the Actions tab if that happens.

You can test the pinger locally:

```bash
RENDER_URL=https://your-service.onrender.com pnpm keep-alive:ping
```

Alternative: create a Render Cron Job with schedule `*/10 * * * *`, command `pnpm keep-alive:ping`, and a `RENDER_URL` env var. Render cron jobs have a $1/month minimum charge.

## Quality gates

Code quality is enforced automatically:

- **Pre-commit** — Husky runs lint-staged on commit: ESLint and Prettier auto-fix staged files.
- **CI** — GitHub Actions (`.github/workflows/ci.yml`) runs lint, typecheck, format check, and build on every push/PR to `main`. These checks are required before merging (branch protection).

## Project structure

```
app/        # Next.js App Router pages and layouts
  (site)/   # public pages: home, about, services, projects, blog, contact
  cmd-panel/# admin dashboard (auth-guarded)
  actions/  # server actions (auth + admin CRUD)
components/ # UI, layout, admin, and blog components
db/         # Drizzle schema, connection, seed
lib/        # cached data readers, auth, cache tags, shared helpers
public/     # static assets
drizzle/    # generated migrations (when using db:generate)
.github/    # CI workflow, PR/issue templates, CODEOWNERS
```

## Contributing

1. Create a branch: `feat/description` or `fix/description`
2. Commit using conventional messages, e.g. `feat(auth): add login page`
3. Open a pull request targeting `main` — the PR template will guide you
4. CI must pass; get a review from the CODEOWNER, then merge

Branch protection on `main` enforces pull requests, at least 1 approval, and passing checks. Never push directly to `main`.

## Team

To request access to this repository, join the upsocom GitHub organization and ask an owner to grant you access.

## License

All rights reserved. © upsocom.
