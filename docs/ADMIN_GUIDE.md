# Admin website guide

The admin website is a separate React app where the owner edits everything the public website shows. It talks only to the API (`docs/API.md`). Build it in its own repository (`pahadi-bakra-admin`) and host it at `admin.pahadibakra.com`.

## 1. What "edit everything" means here

The owner can:
- **Edit** any text, image, price, itinerary day, FAQ, guide bio, setting.
- **Add and remove** trips, regions, guides, posts, FAQs, whole pages, and **sections inside pages**.
- **Reorder** sections and itinerary days by dragging, **hide** a section without deleting it.
- **Replace** an image from the media library (alt text required).
- **Preview** a draft exactly as the public site will show it, then **publish**, and **roll back**.

The owner cannot change fonts, colours or layout code. Designs stay in the website's components, so the site cannot be broken by an edit. If a new layout is needed, a developer adds one section type (a schema and a component).

## 2. Stack

| Need | Use |
|---|---|
| App | React 19 + Vite + TypeScript |
| Routing and data | TanStack Router and TanStack Query |
| Forms | React Hook Form + zod (`zodResolver`) |
| UI | Tailwind + shadcn/ui (same look as the website's tools, quick to build) |
| Rich paragraphs | simple textarea per paragraph (matches the plain-text contract); optional Tiptap later with a restricted toolbar |
| Drag and drop | `@dnd-kit/core` and `@dnd-kit/sortable` |
| Upload | `react-dropzone` and `react-easy-crop` |
| Tables | TanStack Table |
| Toasts, dialogs | sonner, shadcn dialog |

## 3. Folder structure

```
pahadi-bakra-admin/
  src/
    api/              client.ts (fetch + token refresh), auth.ts, one file per collection
    contracts/        types + zod schemas shared with the website and server
    routes/           login, dashboard, trips/, regions/, pages/, media, enquiries, users, settings, audit
    components/
      forms/          Field, TextField, NumberField, SelectField, ImagePicker, RepeatableList, ParagraphList
      sections/       one editor per section type + SectionList (drag and drop) + SectionPicker
      layout/         Shell, Sidebar, Topbar, ConfirmDialog, StatusBadge, UnsavedChangesGuard
    hooks/            useAuth, useAutosaveDraft, useUnsavedChanges
    lib/              schema-to-form helpers, permissions.ts
  .env.example        VITE_API_URL, VITE_SITE_URL
```

### Sharing types
The website, server and admin must agree on one shape. Easiest: put `src/types/index.ts` and `src/lib/content-schema.ts` in a small package, for example `@pahadibakra/contracts`, in a monorepo (`npm workspaces`). Until then copy the two files and keep them in sync in a pull-request checklist. The website's `src/test/api-contract.test.ts` shows how to test them.

## 4. Authentication flow

1. `POST /api/auth/login` (email, password, one-time code). The response gives an **access token** (15 minutes); the **refresh token** arrives as an httpOnly cookie.
2. Keep the access token **in memory only** (not localStorage). When a request returns 401, call `/api/auth/refresh` once, then retry; if that fails, send the user to the login page.
3. `GET /api/auth/me` on app start decides which menu items to show (by role).
4. Hide buttons the role cannot use, but remember the **server** enforces permissions.
5. Auto-logout after 30 minutes idle. Show a "Session expired" message.

## 5. Screens

| Screen | What it does |
|---|---|
| **Login** | email, password, 2FA code, "Invalid email or password" message |
| **Dashboard** | unread enquiries, recently edited items, drafts waiting to publish, shortcuts |
| **Trips** (list) | search, filter by type, region and status; badges Draft or Published; duplicate, delete |
| **Trip editor** | tabs below |
| **Regions** | facts, overview paragraphs, "what makes it different" list, season months, map points, trip rows |
| **Guides, Projects, Government projects, Blog, Peaks, Valleys, Testimonials** | list + form each |
| **FAQs** | groups, questions and answers, drag to reorder |
| **Pages** | list of pages; **page editor** with the section builder |
| **Media library** | grid, upload, search, edit alt text, see where used, delete if unused |
| **Enquiries** | inbox, filter, mark handled, add a note, export CSV |
| **Site settings** | phone, WhatsApp, email, address, hours, social links |
| **Redirects** | old URL to new URL |
| **Users** (owner) | invite, change role, disable, reset 2FA |
| **Audit log** (owner) | who changed what, when |

### Trip editor tabs
1. **Basics**: name, slug (auto from name, editable), type, status, regions (multi-select), start city, duration, elevation, best time, price, featured.
2. **Difficulty**: technical (1 to 5), physical (1 to 5), difficulty text, fitness level, ski level (ski only).
3. **Image and text**: main image (picker), card description, overview, what to expect.
4. **Itinerary**: repeatable rows (day or range, plan, elevation, walking time, overnight), drag to reorder, "Add day".
5. **Price blocks**: includes, excludes (repeatable lists), getting here, equipment groups (name, items, rentable).
6. **SEO**: page title and description (character counters), social image.
A sticky bar shows **Save draft**, **Preview**, **Publish**, **Unpublish**, **History**.

## 6. The section builder (pages)

Each page is `sections[]`. The editor shows:
- a **list of sections** (left) with drag handles, a visibility switch (eye icon), duplicate and delete;
- an **"Add section"** button opening a picker of the nine types with a small thumbnail;
- the **form for the selected section** (right), generated for its type;
- a **preview** tab that opens the real page in draft mode.

Form fields per section type (mirror `content-schema.ts`):

| Section | Fields |
|---|---|
| hero | eyebrow, title, subtitle, image, up to 3 buttons (label, link) |
| richText | eyebrow, heading, paragraphs (add or remove), size (normal or lead) |
| imageText | heading, paragraphs, image, icon (dropdown), number, "image on the right" switch |
| cards | eyebrow, heading, items (title, text, image, icon, number), drag to reorder |
| stats | items (value, label) |
| quote | text, author |
| gallery | heading, images (multi-select from library, drag to reorder) |
| tripGrid | heading, trip type, region, how many |
| cta | title, text, button |

Validation: run the same zod schema in the browser (`sectionSchema.safeParse`) and show inline errors. Links must start with `/` or `https://`. Every image needs alt text.
Tips: generate section ids with `crypto.randomUUID()`; keep the array in React state and save the whole `sections` array with `PUT /api/admin/pages/:id`.

## 7. Image picker and media library

- Field shows a thumbnail, **Choose** (opens the library dialog), **Upload new**, **Remove**.
- Upload dialog: drop zone, preview, optional crop to 16:10 or 4:3, **alt text required**, shows progress. Call `POST /api/admin/media` (multipart).
- The saved value in content is a **MediaRef** `{ url, alt, width, height }`.
- Library shows where an image is used and blocks deleting images that are in use.

## 8. Preview, publish, history

- **Save draft** keeps the public site unchanged. Autosave drafts every 30 seconds into local state; warn on leaving with unsaved changes.
- **Preview**: call `GET /api/admin/:collection/:id/preview-token`, then open `https://www.pahadibakra.com/<path>?preview=<token>`. *(Website task: if the `preview` query is present, the loader fetches `/api/admin/preview/<token>` instead of the published endpoint and shows a "Draft preview" banner.)*
- **Publish** shows a confirm dialog with a summary of what changes. The server saves a version, flips `published`, writes the audit log and triggers revalidation.
- **History** lists the last 30 versions with date and editor; **Restore** previews first, then confirms.

## 9. Roles in the interface

| Feature | Owner | Editor | Viewer |
|---|---|---|---|
| View everything | yes | yes | yes |
| Edit, upload, publish | yes | yes | no |
| Delete | yes | no | no |
| Users, audit log, settings | yes | no | no |
Implement `can(user, "publish")` in `lib/permissions.ts` and use it to show or hide controls.

## 10. Usability details that matter to a non-technical owner

- Plain labels ("Trip name", "Short description for the card") and help text under tricky fields.
- Character counters for SEO fields; live slug preview.
- Confirm dialogs for delete and unpublish; undo through history.
- Clear status badges (Draft, Published, Has unpublished changes).
- Mobile friendly enough to fix a typo from a phone.
- A short in-app "How to" page and a 15-minute training session.

## 11. Security for the admin app

- Hosted on its own subdomain, `noindex` meta and `X-Robots-Tag: noindex`, no links from the public site.
- Strict CSP (`default-src 'self'`; `connect-src` only the API; `img-src` self and your image CDN), plus `X-Frame-Options: DENY`.
- Tokens in memory, refresh cookie httpOnly. Never store passwords or tokens in localStorage.
- Render all content as text (React escapes it). Do not use `dangerouslySetInnerHTML`.
- Two-factor sign-in for the owner, idle timeout, optional IP allow-list at the host.
- The API remains the real gatekeeper: hiding a button is not security.

## 12. Build order (about 6 to 8 weeks part time)

1. **Week 1**: repo, shell layout, login, token refresh, route guards, role helper.
2. **Week 2**: generic list screen and form components (TextField, RepeatableList, ImagePicker); settings and FAQs.
3. **Week 3**: media library and upload; trips editor (all tabs).
4. **Week 4**: regions, guides, projects, blog, peaks, testimonials.
5. **Week 5**: pages and the section builder (drag and drop, nine editors).
6. **Week 6**: preview tokens, publish, history and restore; enquiries inbox.
7. **Week 7**: users, audit log, redirects; polish and accessibility.
8. **Week 8**: testing (Playwright flows: login, edit trip, upload image, add section, publish, restore), security review, deploy, owner training.

## 13. Website tasks that go with it
- Draft preview mode (`?preview=`) as described above.
- Show real uploaded images in trip, guide and blog pages (the website already accepts a MediaRef anywhere an image is used).
- Add the API and image CDN to the website's CSP.
- Move remaining hard-coded pages (Custom Journeys, About, Ski copy, legal pages) to sections one at a time: create the page document, make the route read `pageQuery(slug)` like `our-approach.tsx` does.
- Generate `sitemap.xml` from `/api/trips`, `/api/regions`, `/api/pages` and `/api/blog`.
