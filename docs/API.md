# Pahadi Bakra API contract

This is the single source of truth between three programs: the **website** (reads), the **admin app** (reads and writes) and the **server** (owns the data).
The website already calls every *public* endpoint below (see `src/api/index.ts`). The admin endpoints are what you build next.

- Base URL: `https://api.pahadibakra.com` (set as `VITE_API_URL` in the website)
- Format: JSON in, JSON out (`Content-Type: application/json`), UTF-8
- Dates: ISO 8601 strings (`2026-12-19T10:00:00.000Z`)
- Ids: MongoDB `_id` is returned as `id` (string). Public URLs always use `slug`.
- Images: either a bundled key (legacy, e.g. `"hero"`) or a **MediaRef** `{ "url": "https://...", "alt": "text", "width": 1600, "height": 1000 }`. Alt text is required.
- TypeScript shapes: `src/types/index.ts`. Runtime validation shapes (zod): `src/lib/content-schema.ts`. Use the same files in the server and admin (see ADMIN_GUIDE, "Sharing types").

## 1. Public endpoints (no login, published content only)

| Method | Path | Returns | Notes |
|---|---|---|---|
| GET | `/api/health` | `{ "ok": true }` | uptime checks |
| GET | `/api/settings` | `SiteConfig` | phone, WhatsApp, email, address, hours, social links |
| GET | `/api/trips` | `Trip[]` | filters: `?type=climb\|trek\|ski`, `?region=miyar` (region id) |
| GET | `/api/trips/:slug` | `Trip` | 404 if missing or unpublished |
| GET | `/api/regions` | `Region[]` | includes `trips[]` rows, `mapPoints[]`, `months` |
| GET | `/api/guides` | `Guide[]` | |
| GET | `/api/projects` | `Project[]` | |
| GET | `/api/government-projects` | `GovernmentProject[]` | |
| GET | `/api/blog` | `BlogPost[]` | newest first |
| GET | `/api/blog/:slug` | `BlogPost` | 404 if missing |
| GET | `/api/peaks` | `Peak[]` | peak map |
| GET | `/api/valleys` | `Valley[]` | peak map |
| GET | `/api/faqs` | `FaqGroup[]` | `[{ title, items: [{ q, a }] }]` |
| GET | `/api/testimonials` | `Testimonial[]` | |
| GET | `/api/pages` | page list (no sections) | for sitemaps |
| GET | `/api/pages/:slug` | `PageDoc` (with `sections`) | 404 if missing, unpublished or draft |
| POST | `/api/enquiries` | `{ "success": true }` (201) | see below |

**Caching.** Send `Cache-Control: public, max-age=0, s-maxage=60, stale-while-revalidate=300` on public GETs. Visitors get fast cached answers and edits show within about a minute.

**Failure behaviour of the website.** On network errors or 5xx the website falls back to the content bundled at build time, so a server outage does not take the site down. A 4xx (for example 404) is trusted and never masked. Responses for pages and FAQs are validated with zod; invalid data is ignored.

### POST /api/enquiries
Body (`Enquiry`): `firstName`, `lastName`, `email`, `country`, `regarding` (`"Expedition Enquiry" | "Project Tie-Up or Collaboration" | "General Enquiry"`), `trip?`, `preferredDates?`, `message`, `consent` (must be `true`), `website?` (honeypot, must be empty).

| Status | Meaning |
|---|---|
| 201 | saved and emailed |
| 200 | honeypot filled: pretend success, store nothing |
| 422 | validation failed (`{ error, fields[] }`) |
| 429 | rate limit (suggested: 5 per IP per minute, 20 per day) |

The server must: validate with zod, strip HTML, cap lengths (message 5,000), store in `enquiries`, email the owner, and never reveal internal errors.

## 2. Admin endpoints (login required)

All admin routes live under `/api/admin/...` and need `Authorization: Bearer <accessToken>` **or** the httpOnly session cookie. Every route checks the role on the server.

### Auth
| Method | Path | Notes |
|---|---|---|
| POST | `/api/auth/login` | `{ email, password, otp? }` → `{ accessToken, user }` and sets the refresh cookie |
| POST | `/api/auth/refresh` | uses the refresh cookie, rotates it |
| POST | `/api/auth/logout` | clears the cookie, revokes the refresh token |
| GET | `/api/auth/me` | current user and role |
| POST | `/api/auth/2fa/setup` · `/verify` | TOTP enrolment |
| POST | `/api/auth/password` | change password (needs current password) |

### Content collections
Same pattern for `trips`, `regions`, `guides`, `projects`, `government-projects`, `blog`, `peaks`, `valleys`, `faqs`, `testimonials`, `pages`:

| Method | Path | Purpose |
|---|---|---|
| GET | `/api/admin/:collection?status=draft\|published&q=text&page=1&limit=20` | list with search |
| GET | `/api/admin/:collection/:id` | one document (draft or published) |
| POST | `/api/admin/:collection` | create (starts as draft) |
| PUT | `/api/admin/:collection/:id` | save changes (saves a version) |
| POST | `/api/admin/:collection/:id/publish` | make live |
| POST | `/api/admin/:collection/:id/unpublish` | take offline |
| POST | `/api/admin/:collection/:id/duplicate` | copy as draft |
| DELETE | `/api/admin/:collection/:id` | soft delete (Owner only) |
| GET | `/api/admin/:collection/:id/versions` | last 30 versions |
| POST | `/api/admin/:collection/:id/restore/:versionId` | roll back |
| GET | `/api/admin/:collection/:id/preview-token` | short-lived token so the website can show the draft at `?preview=<token>` |

`settings` and `faqs` are single documents: `GET/PUT /api/admin/settings`, `GET/PUT /api/admin/faqs`.

### Media
| Method | Path | Notes |
|---|---|---|
| POST | `/api/admin/media` | multipart upload, field `file`, plus `alt` (required). Returns `MediaRef` + `id` |
| GET | `/api/admin/media?q=&page=` | library |
| PUT | `/api/admin/media/:id` | edit alt text or title |
| DELETE | `/api/admin/media/:id` | blocked if the image is still used (409 with the list of uses) |

Accept only JPEG, PNG, WebP, AVIF; max 10 MB; re-encode server-side; store originals in cloud storage and serve through a CDN.

### Enquiries inbox
| Method | Path |
|---|---|
| GET | `/api/admin/enquiries?status=new\|handled&page=` |
| PATCH | `/api/admin/enquiries/:id` (`{ status, note }`) |
| GET | `/api/admin/enquiries/export.csv` |

### Other
| Method | Path | Role |
|---|---|---|
| GET/POST/PATCH/DELETE | `/api/admin/users` | Owner |
| GET | `/api/admin/audit-log?page=` | Owner |
| GET/POST/DELETE | `/api/admin/redirects` | Owner, Editor |
| POST | `/api/admin/revalidate` | Owner, Editor (calls the website hook) |

### Roles
| Role | Can do |
|---|---|
| owner | everything, including users, settings, delete, audit log |
| editor | create and edit content, upload media, publish, handle enquiries |
| viewer | read-only |

## 3. Page sections

A page is `{ slug, title, published, seo, sections[] }`. Each section is `{ id, type, visible, data }`. The website renders only `visible` sections, in array order. Types (full limits in `content-schema.ts`):

| type | data |
|---|---|
| `hero` | `eyebrow?, title, subtitle?, image?, buttons?[{label,href}]` |
| `richText` | `eyebrow?, heading?, body: string[], size?: "normal"\|"lead"` |
| `imageText` | `heading, body: string[], image, icon?, number?, flip?` |
| `cards` | `eyebrow?, heading?, items[{title,text,image?,icon?,number?}]` |
| `stats` | `items[{value,label}]` |
| `quote` | `text, author?` |
| `gallery` | `heading?, images[]` |
| `tripGrid` | `eyebrow?, heading, tripType?, region?, limit?` |
| `cta` | `title, text?, button?{label,href}` |

Links must start with `/` or `https://`. Text is plain text (no HTML), so editors cannot inject scripts.
New page types need one new section in `content-schema.ts` and one case in `components/sections/section-renderer.tsx`.
Any page is served at `/p/<slug>`; built-in routes such as `/our-approach` read the page with the same slug.

## 4. Errors

```json
{ "error": "Human readable message", "code": "VALIDATION_FAILED", "fields": { "email": "Invalid email" } }
```
`400` bad request · `401` not logged in · `403` wrong role · `404` not found · `409` conflict · `413` too large · `422` validation · `429` rate limited · `500` server error (generic message only).

## 5. Revalidation (optional)
The website fetches fresh data on each request, so edits appear within the cache time (about 60 s). To publish instantly, the server can call a purge hook on the host (for example a Vercel Deploy Hook or the CDN purge API) after `publish`.
