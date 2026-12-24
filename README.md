# Pahadi Bakra Adventure

Pahadi Bakra Adventure is a content-led website for a mountain guiding,
expedition, trekking, custom journey and field-work business. It is built as a
server-rendered React application with TanStack Start and uses typed local
content by default. A separately hosted API can be enabled when the business is
ready to move content and enquiry delivery out of the frontend.

> This repository contains the website only. It does not contain a database,
> Express API, payment processing system, authentication system or working
> admin dashboard.

## Contents

- [Technology](#technology)
- [Run locally](#run-locally)
- [Environment variables](#environment-variables)
- [How the application is organised](#how-the-application-is-organised)
- [Routes](#routes)
- [Where to update content](#where-to-update-content)
- [External API contract](#external-api-contract)
- [Enquiries and fallback behaviour](#enquiries-and-fallback-behaviour)
- [Images and assets](#images-and-assets)
- [Testing and quality checks](#testing-and-quality-checks)
- [Build and deployment](#build-and-deployment)
- [Handover checklist](#handover-checklist)
- [Troubleshooting](#troubleshooting)

## Technology

- React 19 and TypeScript
- TanStack Start and TanStack Router for SSR and file-based routing
- Vite 8 for development and production builds
- TanStack React Query for cached content reads
- Tailwind CSS 4 plus the shared styles in [`src/styles.css`](./src/styles.css)
- Radix UI primitives and Lucide icons
- Framer Motion and Lenis for motion
- Zod and React Hook Form for enquiry validation
- Vitest, Testing Library and jsdom for tests
- Vercel-compatible deployment configuration in [`vercel.json`](./vercel.json)

The package manager can be Bun or npm. The checked-in `bun.lock` is the
preferred lockfile for reproducible Bun installs; `package-lock.json` is also
available for npm-based environments.

## Run locally

### Prerequisites

- Node.js 20 or newer
- Bun 1.x (recommended) or npm

### Install and start

```bash
bun install
bun run dev
```

The development server prints its local URL. Vite normally uses port 3000,
but the platform configuration may choose another available port.

Using npm:

```bash
npm install
npm run dev
```

Create a local environment file only when you need to change the defaults:

```bash
copy .env.example .env
```

Never commit `.env` or credentials. Only variables prefixed with `VITE_` are
available in browser code, so they must never contain private secrets.

## Environment variables

| Variable                 | Default | Purpose                                                                                               |
| ------------------------ | ------- | ----------------------------------------------------------------------------------------------------- |
| `VITE_API_URL`           | empty   | HTTPS origin of the external API, without the `/api` suffix. Empty means typed local content is used. |
| `VITE_TURNSTILE_ENABLED` | `false` | Fails closed in the form until Turnstile verification is wired to the external API.                   |
| `VITE_ANALYTICS_ENABLED` | `false` | Reserved feature flag; analytics are not enabled by default.                                          |

Example:

```env
VITE_API_URL=https://api.example.com
VITE_TURNSTILE_ENABLED=false
VITE_ANALYTICS_ENABLED=false
```

The API switch is implemented in [`src/api/index.ts`](./src/api/index.ts).
When `VITE_API_URL` is blank, the application reads from the typed modules in
[`src/data/`](./src/data/). When it is set, content reads use the API instead.
With a blank API URL, enquiry submissions use the server-side SMTP settings
listed in the environment section.

## How the application is organised

```text
src/
├── api/          External API adapters, local fallback reads and React Query options
├── assets/       Bundled WebP/SVG images
├── components/
│   ├── site/     Site-specific layout, motion, forms and shared content components
│   └── ui/       Reusable Radix/Tailwind UI primitives
├── data/         Typed business records and editorial copy
├── hooks/        Small reusable React hooks
├── lib/          SEO, navigation, validation, error handling and utility helpers
├── pages/        Reusable page templates used by route files
├── routes/       TanStack file-based routes and route loaders
├── test/         Unit and route tests
├── types/        Shared TypeScript domain interfaces
├── router.tsx    Router factory and React Query context
├── server.ts     SSR entry and error normalisation
└── styles.css    Design tokens and shared responsive styles
```

### Request and rendering flow

1. A file in [`src/routes/`](./src/routes/) declares a URL, metadata, loader and
   page component.
2. The loader primes a React Query cache using a query option from
   [`src/api/index.ts`](./src/api/index.ts).
3. A reusable template in [`src/pages/`](./src/pages/) reads the cached data
   and renders the page.
4. Content comes from [`src/data/`](./src/data/) or the configured external API.
5. The root route wraps every page with the shared
   [`SiteLayout`](./src/components/site-layout.tsx).

Keep business records in `src/data` and keep route files thin. Do not edit
[`src/routeTree.gen.ts`](./src/routeTree.gen.ts); it is generated by TanStack
Start.

## Routes

| URL                                            | Purpose                                 | Main source                                                                                                                  |
| ---------------------------------------------- | --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `/`                                            | Home page                               | [`src/routes/index.tsx`](./src/routes/index.tsx)                                                                             |
| `/about`                                       | Team and company story                  | [`src/routes/about.tsx`](./src/routes/about.tsx)                                                                             |
| `/climbs`                                      | Climbing catalogue and filters          | [`src/routes/climbs.index.tsx`](./src/routes/climbs.index.tsx)                                                               |
| `/climbs/:slug`                                | Climbing detail page                    | [`src/routes/climbs.$slug.tsx`](./src/routes/climbs.$slug.tsx)                                                               |
| `/treks`                                       | Trekking catalogue and filters          | [`src/routes/treks.index.tsx`](./src/routes/treks.index.tsx)                                                                 |
| `/treks/:slug`                                 | Trek detail page                        | [`src/routes/treks.$slug.tsx`](./src/routes/treks.$slug.tsx)                                                                 |
| `/custom-journeys`                             | Custom expedition offering              | [`src/routes/custom-journeys.tsx`](./src/routes/custom-journeys.tsx)                                                         |
| `/field-work/projects`                         | Field-work overview                     | [`src/routes/field-work.projects.tsx`](./src/routes/field-work.projects.tsx)                                                 |
| `/field-work/chhattisgarh-climbing-initiative` | Chhattisgarh initiative                 | [`src/routes/field-work.chhattisgarh-climbing-initiative.tsx`](./src/routes/field-work.chhattisgarh-climbing-initiative.tsx) |
| `/field-work/collaborations`                   | Government and sponsor collaborations   | [`src/routes/field-work.collaborations.tsx`](./src/routes/field-work.collaborations.tsx)                                     |
| `/field-work/government-collaboration`         | Legacy redirect route                   | [`src/routes/field-work.government-collaboration.tsx`](./src/routes/field-work.government-collaboration.tsx)                 |
| `/blog`                                        | Blog index                              | [`src/routes/blog.index.tsx`](./src/routes/blog.index.tsx)                                                                   |
| `/blog/:slug`                                  | Blog article                            | [`src/routes/blog.$slug.tsx`](./src/routes/blog.$slug.tsx)                                                                   |
| `/contact`                                     | Enquiry form and direct contact options | [`src/routes/contact.tsx`](./src/routes/contact.tsx)                                                                         |
| `/payment-policy`                              | Payment and cancellation information    | [`src/routes/payment-policy.tsx`](./src/routes/payment-policy.tsx)                                                           |
| `/privacy-policy`                              | Privacy policy                          | [`src/routes/privacy-policy.tsx`](./src/routes/privacy-policy.tsx)                                                           |
| `/terms-and-conditions`                        | Terms and conditions                    | [`src/routes/terms-and-conditions.tsx`](./src/routes/terms-and-conditions.tsx)                                               |
| `/admin`                                       | Reserved, protected admin placeholder   | [`src/routes/admin.tsx`](./src/routes/admin.tsx)                                                                             |

## Admin website plan

The public site should remain separate from the future administration
application. Build the admin interface only after a backend and authentication
provider exist; do not add passwords or content mutations to this frontend.

Recommended structure:

- **Dashboard:** enquiry count, unread enquiries, upcoming trips and content
  needing review.
- **Enquiries:** searchable inbox with status (`new`, `in progress`, `replied`,
  `closed`), notes, assignment and reply history.
- **Trips:** create and edit trip details, pricing, dates, itineraries,
  inclusions, exclusions, equipment and publication status.
- **Projects:** manage field-work projects, collaborations, sponsors and
  verification status.
- **Blog:** draft, preview, schedule and publish articles with image alt text.
- **Media:** upload approved images, validate dimensions and manage alt text.
- **Settings:** team members, roles, contact details, SMTP status, audit logs
  and site-wide configuration.

Visual direction: use the same Pahadi Bakra tokens, typography and restrained
mountain palette as the public site, but use a denser application layout:
left sidebar, compact top bar, cards for summary metrics, tables for records,
and a right-side detail drawer for quick editing. Keep destructive actions
clearly separated, show save status, and make every table keyboard accessible.

Minimum backend requirements:

1. Session-based authentication with secure, HTTP-only cookies and MFA for
   administrators.
2. Server-side authorization with roles such as owner, editor and enquiry
   manager.
3. Database-backed content and enquiries; the current typed files are not an
   admin database.
4. Audit logs for publishing, pricing, permissions and enquiry changes.
5. Rate limits, CSRF protection, validation, backups and a separate admin
   deployment or subdomain such as `admin.pahadibakra.com`.

Route filenames use TanStack Start conventions. `$slug` is a dynamic URL
segment, and `index.tsx` represents the parent path. Add new pages as route
files rather than introducing React Router or a second routing system.

## Where to update content

| Content                                                          | File                                                                                                                      |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Brand details, navigation copy, page copy and cancellation rules | [`src/data/siteConfig.ts`](./src/data/siteConfig.ts)                                                                      |
| Trips, itineraries, inclusions, exclusions and equipment         | [`src/data/trips.ts`](./src/data/trips.ts)                                                                                |
| Guides and biographies                                           | [`src/data/guides.ts`](./src/data/guides.ts)                                                                              |
| Field-work projects                                              | [`src/data/projects.ts`](./src/data/projects.ts) and [`src/data/governmentProjects.ts`](./src/data/governmentProjects.ts) |
| Blog posts                                                       | [`src/data/blog.ts`](./src/data/blog.ts)                                                                                  |
| Testimonials and sponsor content                                 | [`src/data/testimonials.ts`](./src/data/testimonials.ts) and [`src/data/collaborations.ts`](./src/data/collaborations.ts) |
| Custom journey editorial content                                 | [`src/data/customJourneys.ts`](./src/data/customJourneys.ts)                                                              |
| Legal drafts                                                     | [`src/data/legal.ts`](./src/data/legal.ts)                                                                                |
| Image names, dimensions and alt text                             | [`src/data/images.ts`](./src/data/images.ts)                                                                              |
| Shared domain interfaces                                         | [`src/types/index.ts`](./src/types/index.ts)                                                                              |

### Adding or editing a trip

1. Add or update a record in `src/data/trips.ts`.
2. Give it a unique `slug` and matching `id`.
3. Set `type` to `climb` or `trek`.
4. Use an existing key from `src/data/images.ts`.
5. Set `published: false` when content is not ready for the public site.
6. Add itinerary, pricing and equipment only when they are verified.
7. Run the test and build commands before publishing.

Most records inherit shared timestamps and publication defaults from
`documentDefaults`. The external API must return objects matching the
interfaces in `src/types/index.ts`.

## External API contract

Set `VITE_API_URL` to an API origin such as `https://api.example.com`; do not
include `/api` or a trailing slash. The frontend requests:

| Method | Endpoint                              | Response                                       |
| ------ | ------------------------------------- | ---------------------------------------------- |
| `GET`  | `/api/trips?type=climb&region=Ladakh` | `Trip[]`                                       |
| `GET`  | `/api/trips/:slug`                    | `Trip`                                         |
| `GET`  | `/api/guides`                         | `Guide[]`                                      |
| `GET`  | `/api/projects`                       | `Project[]`                                    |
| `GET`  | `/api/government-projects`            | `GovernmentProject[]`                          |
| `GET`  | `/api/blog`                           | `BlogPost[]`                                   |
| `GET`  | `/api/blog/:slug`                     | `BlogPost`                                     |
| `POST` | `/api/enquiries`                      | `{ "success": true }` after genuine acceptance |

The adapter adds a 15-second request timeout and throws on non-2xx responses.
The API must handle CORS for the deployed website origin and must validate
enquiry data again on the server. Client-side validation is not a security
boundary.

The API is expected to provide its own authentication, database, rate limiting,
spam protection, email/CRM delivery and operational logging. See
[`SECURITY.md`](./SECURITY.md) for the security requirements and
[`src/api/index.ts`](./src/api/index.ts) for the exact switch behaviour.

## Enquiries and fallback behaviour

The contact form is implemented in
[`src/components/site/enquiry-form.tsx`](./src/components/site/enquiry-form.tsx)
and validated by [`src/lib/enquiry.ts`](./src/lib/enquiry.ts). It includes:

- required field validation and bounded input lengths;
- a honeypot field;
- a three-second minimum submit time;
- a 30-second client-side cooldown;
- explicit consent for the privacy policy;
- a WhatsApp fallback when delivery is unavailable or rejected.

When `VITE_API_URL` is empty, enquiries are delivered through SMTP using the
server-only `SMTP_*` variables. If SMTP is not configured or delivery fails,
the visitor is directed to WhatsApp or email instead. Do not replace this with
a simulated success response.

Set these variables in the server environment:

| Variable        | Purpose                                                         |
| --------------- | --------------------------------------------------------------- |
| `SMTP_HOST`     | SMTP server hostname                                            |
| `SMTP_PORT`     | SMTP port, usually `587` for STARTTLS or `465` for implicit TLS |
| `SMTP_USER`     | SMTP username                                                   |
| `SMTP_PASSWORD` | SMTP password or app password                                   |
| `SMTP_FROM`     | Verified sender address                                         |
| `SMTP_TO`       | Inbox that receives website enquiries                           |

These values must not use the `VITE_` prefix because that would expose them to
browser code.

Turnstile currently fails closed when `VITE_TURNSTILE_ENABLED=true`; enabling
the flag before implementing token rendering and server verification will
prevent online submissions by design.

## Images and assets

Images are imported from [`src/assets/`](./src/assets/) and exposed through the
central map in [`src/data/images.ts`](./src/data/images.ts). Components should
refer to an image key, not import individual assets. This keeps local
development independent of hosted asset URLs and lets the owner replace
photography in one place.

When adding a photo:

1. Optimise it for web delivery and place it in `src/assets/`.
2. Add a typed entry in `src/data/images.ts`.
3. Provide accurate, descriptive alt text.
4. Update the relevant data record to use the image key.
5. Do not invent destination-specific claims for provisional imagery.

## Testing and quality checks

Run the smallest relevant check while developing, then run the full baseline
before handover:

```bash
bun run test
bun run lint
bun run build
```

Equivalent npm commands are `npm run test`, `npm run lint` and `npm run build`.
Tests live in [`src/test/`](./src/test/) and cover routing, filtering, business
rules, navigation and enquiry validation.

Formatting is provided by Prettier:

```bash
bunx prettier --write src README.md
```

Do not format generated files or `node_modules`.

## Build and deployment

The production build is generated by `vite build` and uses the platform's
TanStack/Vite configuration in [`vite.config.ts`](./vite.config.ts). The
production server entry and SSR error handling are in
[`src/server.ts`](./src/server.ts). Deployment headers are defined in
[`vercel.json`](./vercel.json).

### Deploy the public website to Vercel

1. Deploy the API to Render first and verify `https://api.pahadibakra.com/api/health`.
   The API's Render setup and persistent-storage requirements are documented in
   the API repository.
2. In Vercel, import this website repository. Use the detected TanStack Start
   framework settings; the install command is `npm ci` and the build command is
   `npm run build`. Leave the output directory at its detected/default value.
3. Add these Vercel environment variables for **Production**:

   ```env
   VITE_API_URL=https://api.pahadibakra.com
   VITE_SITE_URL=https://www.pahadibakra.com
   VITE_TURNSTILE_ENABLED=false
   VITE_ANALYTICS_ENABLED=false
   ```

   `VITE_*` values are public build-time configuration, never secrets. Add or
   change them in Vercel and redeploy so the production bundle picks them up.
4. Add `www.pahadibakra.com` (and optionally the apex domain) to the Vercel
   project, then configure the DNS records shown by Vercel.
5. Keep `https://api.pahadibakra.com` in the `connect-src` policy in
   [`vercel.json`](./vercel.json). If you use a different API hostname, allow
   that exact HTTPS origin there as well as in the API's `ALLOWED_ORIGINS`.
6. Test the production home page, a trip detail page, contact form submission,
   legal pages and the legacy collaboration redirect. Confirm the enquiry is
   visible in the API/admin inbox; this API does not send enquiry emails yet.

For a temporary `*.onrender.com` API URL, add that exact origin to
`connect-src` in `vercel.json` and redeploy. Do not use a broad wildcard for
Render domains.

If you also deploy the separate admin portal, use a second Vercel project and
set `VITE_API_URL=https://api.pahadibakra.com` and
`VITE_SITE_URL=https://www.pahadibakra.com`. Add its production domain to the
API's exact `ALLOWED_ORIGINS` list. Keep the admin portal private to
authenticated staff; it is not the public site's `/admin` placeholder.

## Handover checklist

- [ ] Confirm the company name, address, phone, email and opening hours in
      [`src/data/siteConfig.ts`](./src/data/siteConfig.ts).
- [ ] Replace placeholder `#` social links with verified URLs.
- [ ] Review all TODOs in `src/data/` and approve or replace provisional copy.
- [ ] Verify trip difficulty, pricing, itineraries, inclusions and cancellation
      rules with the operations team.
- [ ] Supply approved guide biographies, testimonials, logos and photography.
- [ ] Approve the privacy policy, terms, payment policy and cancellation text.
- [ ] Configure and verify SMTP or the external API before enabling online enquiry delivery.
- [ ] Configure monitoring, API rate limiting and email/CRM notifications.
- [ ] Update `public/sitemap.xml` and hosting redirects when the public domain
      or legacy URL map changes.

## Troubleshooting

### The page is empty or content is missing

Check whether a record has `published: true` and whether its image key exists
in `src/data/images.ts`. With `VITE_API_URL` set, inspect the API response
instead of the local data file.

### Enquiries always show the direct-contact fallback

This is expected when `VITE_API_URL` is blank, when the API returns a non-2xx
response, or when Turnstile is enabled without a completed integration. Check
the browser network panel and the API server logs; never treat a frontend
success message as proof of delivery.

### A new route is not recognised

Confirm the file is under `src/routes/`, follows TanStack naming conventions,
and restart the dev server so the generated route tree can be refreshed. Never
edit `src/routeTree.gen.ts` manually.

### Production metadata or images are wrong

Review the route's `head` function and
[`src/lib/seo.ts`](./src/lib/seo.ts). Confirm the image key resolves through
`imageFor`, and update the canonical domain/sitemap for the deployed host.

## Related documents

- [`SECURITY.md`](./SECURITY.md) — security and API requirements
- [`roadmap.md`](./roadmap.md) — planned work and outstanding product decisions
- [`src/routes/README.md`](./src/routes/README.md) — TanStack file-routing rules
- [`.env.example`](./.env.example) — supported environment variables

## Homepage peak map

The interactive map is embedded in the homepage expedition lineup and loaded in the browser through the shared MapLibre component.

- **Content:** edit `src/data/peaks.ts` (peaks and valleys). Add videos as `{ provider: "youtube", id, title }`. Photos are keys from `src/data/images.ts`.
- **Coordinates are placeholders.** Every peak has `coordsApproximate: true` until the guides supply GPS tracks.
- **Tiles are for prototyping only** (OpenTopoMap, Esri imagery, AWS terrain). Before launch, move to a licensed provider (MapTiler, Stadia or Mapbox) in `src/components/site/peak-map-maplibre.tsx` and update the CSP in `public/_headers` and `vercel.json`.
- **Client-only:** MapLibre GL JS is loaded lazily in the browser and requires WebGL. Raster imagery comes from OpenTopoMap or Esri, with AWS Terrarium elevation tiles for 3D terrain. The map uses no private API token.

## Content API and admin integration

The website reads all content through `src/api/index.ts`. With `VITE_API_URL` empty it renders from the typed files in `src/data/`; with it set, it reads the REST API described in `docs/API.md`. If the API is down the site falls back to bundled content.

- `docs/API.md` and `docs/openapi.yaml`: the endpoint contract (public and admin).
- `docs/BACKEND_GUIDE.md`: how to build and deploy the Express + MongoDB server.
- `docs/ADMIN_GUIDE.md`: how to build the admin website.
- `npm run content:export` writes the current content as JSON to `mock-api/db/` (use it to seed MongoDB).
- `npm run mock-api` serves that JSON at `http://localhost:4000/api/...` so you can test the website against an API before the real server exists. Run the website with `VITE_API_URL=http://localhost:4000 npm run dev`.
- Pages built from sections: `src/data/pages.ts`, `src/components/sections/`, route `/p/<slug>`.
