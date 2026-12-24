# Server guide: Node + Express + MongoDB

The server owns all content. The website reads from it, the admin app edits it. Build it in a **separate repository** (`pahadi-bakra-api`).

## 1. Accounts and things to set up first

| Need | Recommended | Notes |
|---|---|---|
| Database | **MongoDB Atlas** (free M0 to start, M10 for production) | create a cluster, a database user with least privilege, and an IP allow-list |
| API hosting | **Render**, **Railway** or **Fly.io** (or a small VPS) | Node 20+, HTTPS included, env vars, auto deploy from GitHub |
| Image storage | **Cloudinary** (easiest, free tier) or **Cloudflare R2 / AWS S3** + CDN | never store images on the API server or in MongoDB |
| Email | **Resend**, **Brevo** or SMTP (Google Workspace) | enquiry notifications |
| Domain | `api.pahadibakra.com` (API), `admin.pahadibakra.com` (admin), `www.pahadibakra.com` (site) | add DNS records at the registrar |
| Source control | GitHub: three repos or one monorepo (site, admin, api) | protect `main`, deploy from it |
| Monitoring | UptimeRobot (uptime), Sentry (errors) | free tiers |

## 2. Project structure

```
pahadi-bakra-api/
  src/
    app.ts              Express app (middleware, routes)
    server.ts           starts the server
    config/env.ts       reads and validates environment variables (zod)
    db.ts               mongoose connection
    models/             one file per collection
    contracts/          copy of src/types + content-schema.ts from the website (or a shared package)
    middleware/         auth.ts, rbac.ts, validate.ts, errors.ts, rateLimit.ts, audit.ts
    routes/
      public.ts         GET /api/... (published only) and POST /api/enquiries
      auth.ts
      admin/            collections.ts, media.ts, enquiries.ts, users.ts, audit.ts
    services/           media.ts (Cloudinary/S3), mail.ts, revalidate.ts, versions.ts
    scripts/seed.ts     imports the JSON exported from the website
  .env.example
  package.json
```

## 3. Setup commands

```bash
mkdir pahadi-bakra-api && cd pahadi-bakra-api
npm init -y
npm i express mongoose zod helmet cors cookie-parser express-rate-limit express-mongo-sanitize \
      argon2 jsonwebtoken otplib multer sharp cloudinary nodemailer pino pino-http dotenv
npm i -D typescript tsx @types/node @types/express @types/cookie-parser @types/multer \
         @types/jsonwebtoken @types/nodemailer vitest supertest @types/supertest mongodb-memory-server
npx tsc --init   # "target":"ES2022","module":"NodeNext","strict":true,"outDir":"dist"
```
`package.json` scripts: `"dev": "tsx watch src/server.ts"`, `"build": "tsc"`, `"start": "node dist/server.js"`, `"seed": "tsx src/scripts/seed.ts"`, `"test": "vitest run"`.

## 4. Environment variables

```
NODE_ENV=production
PORT=4000
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>/pahadibakra?retryWrites=true&w=majority
JWT_ACCESS_SECRET=<64 random bytes, hex>
JWT_REFRESH_SECRET=<different 64 random bytes>
ACCESS_TOKEN_TTL=15m
REFRESH_TOKEN_TTL=7d
COOKIE_DOMAIN=.pahadibakra.com
ALLOWED_ORIGINS=https://www.pahadibakra.com,https://admin.pahadibakra.com
CLOUDINARY_URL=cloudinary://<key>:<secret>@<cloud>
MAIL_FROM="Pahadi Bakra Website <website@pahadibakra.com>"
MAIL_TO=owner@pahadibakra.com
RESEND_API_KEY=...            # or SMTP_HOST/SMTP_USER/SMTP_PASSWORD
SITE_REVALIDATE_HOOK=         # optional deploy/purge hook URL
```
Generate secrets with `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`. Validate all variables at start (`config/env.ts`) and refuse to boot if one is missing. Never commit `.env`.

## 5. Data models (Mongoose)

Every content collection shares these fields. Nested content is validated by zod before saving, so schemas can stay flexible with `Mixed`.

```ts
// models/base.ts
import { Schema } from "mongoose";
export const baseFields = {
  slug: { type: String, required: true, unique: true, match: /^[a-z0-9-]{1,80}$/ },
  published: { type: Boolean, default: false, index: true },
  deletedAt: { type: Date, default: null },
  schemaVersion: { type: Number, default: 1 },
  updatedBy: { type: Schema.Types.ObjectId, ref: "User" },
};
export const baseOptions = {
  timestamps: true,
  toJSON: {
    virtuals: true,
    transform: (_: unknown, ret: any) => { ret.id = String(ret._id); delete ret._id; delete ret.__v; delete ret.deletedAt; return ret; },
  },
};
```

```ts
// models/Trip.ts
const TripSchema = new Schema({
  ...baseFields,
  type: { type: String, enum: ["climb", "trek", "ski"], required: true, index: true },
  name: { type: String, required: true, maxlength: 160 },
  region: String,                 // display text, e.g. "Himachal Pradesh"
  regions: { type: [String], index: true },   // region ids: "miyar", "duhangan", ...
  duration: Number, startCity: String, elevation: String,
  technical: { type: Number, min: 1, max: 5 }, physical: { type: Number, min: 1, max: 5 },
  image: Schema.Types.Mixed,      // string key or MediaRef
  description: String, overview: String, expect: String, bestTime: String,
  price: Number, featured: Boolean, difficulty: String, fitness: String, skiLevel: String,
  itinerary: Schema.Types.Mixed, includes: [String], excludes: [String],
  equipment: Schema.Types.Mixed, gettingHere: String,
}, baseOptions);
```
Create the same way: `Region`, `Guide`, `Project`, `GovernmentProject`, `BlogPost`, `Peak`, `Valley`, `Testimonial`, `Page` (with `title`, `seo`, `sections: Mixed`), `Faqs` (single document), `Settings` (single document).

Other collections:
```ts
Media    { url, publicId, alt, title, width, height, bytes, mime, uploadedBy }
Enquiry  { ...fields from the API contract, status: "new"|"handled", note, ip (hashed), receivedAt }
User     { email (unique, lower-case), name, passwordHash, role: "owner"|"editor"|"viewer",
           totpSecret (encrypted), twoFactorEnabled, failedLogins, lockedUntil, tokenVersion }
Version  { collection, docId, data: Mixed, savedBy, savedAt }      // keep the last 30 per document
AuditLog { userId, action, collection, docId, summary, at, ip }
Redirect { from, to, permanent }
RefreshToken { userId, tokenHash, expiresAt, revokedAt, userAgent }
```
Indexes: `{ published: 1, slug: 1 }`, text index on `name`/`title` for admin search, TTL index on `RefreshToken.expiresAt`.

## 6. The app (key pieces)

```ts
// app.ts
import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoSanitize from "express-mongo-sanitize";
import pinoHttp from "pino-http";
import { env } from "./config/env";

export const app = express();
app.set("trust proxy", 1);                         // behind Render/Railway proxy
app.use(pinoHttp());
app.use(helmet());
app.use(cors({ origin: env.ALLOWED_ORIGINS, credentials: true, methods: ["GET", "POST", "PUT", "PATCH", "DELETE"] }));
app.use(express.json({ limit: "100kb" }));          // uploads use multer, not JSON
app.use(cookieParser());
app.use(mongoSanitize());                           // blocks {"$gt": ""} style injection
app.use("/api", publicRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", requireAuth, adminRoutes);
app.use(errorHandler);                              // never leak stack traces
```

### Public routes (published only)
```ts
// routes/public.ts
router.get("/trips", async (req, res) => {
  const q: any = { published: true, deletedAt: null };
  if (["climb", "trek", "ski"].includes(String(req.query.type))) q.type = req.query.type;
  if (typeof req.query.region === "string") q.regions = req.query.region;   // strings only: stops operator injection
  res.set("Cache-Control", "public, max-age=0, s-maxage=60, stale-while-revalidate=300");
  res.json(await Trip.find(q).sort({ featured: -1, name: 1 }).lean({ virtuals: true }));
});
router.get("/trips/:slug", async (req, res) => {
  const doc = await Trip.findOne({ slug: req.params.slug, published: true, deletedAt: null });
  if (!doc) return res.status(404).json({ error: "Not found" });
  res.json(doc);
});
```
Repeat with a small helper (`listPublished(Model)`, `onePublished(Model)`) for regions, guides, projects, blog, peaks, valleys, testimonials, pages. `GET /api/pages/:slug` must also check `published`.

### Enquiries
```ts
router.post("/enquiries", enquiryLimiter, async (req, res) => {
  if (req.body?.website) return res.json({ success: true });          // honeypot
  const data = enquirySchema.parse(req.body);                         // zod; throws -> 422
  const clean = sanitizeStrings(data);                                // strip tags, trim
  await Enquiry.create({ ...clean, ip: hash(req.ip), status: "new" });
  await sendMail({ to: env.MAIL_TO, subject: `New enquiry: ${clean.regarding}`, text: formatEnquiry(clean) });
  res.status(201).json({ success: true });
});
```
`enquiryLimiter = rateLimit({ windowMs: 60_000, limit: 5 })` plus a daily limiter. Add Cloudflare Turnstile verification later (the website already has `VITE_TURNSTILE_ENABLED`).

### Authentication
- Passwords: `argon2.hash(password)` / `argon2.verify`. Minimum 12 characters.
- Login: look up user, check `lockedUntil`, verify password, count failures (lock for 15 minutes after 5), require TOTP code if `twoFactorEnabled` (mandatory for owners).
- Tokens: **access token** (JWT, 15 min, in memory in the admin app) and **refresh token** (random string, 7 days, stored hashed in `RefreshToken`, sent as an `httpOnly; Secure; SameSite=Lax` cookie on `.pahadibakra.com`). Rotate on each refresh, revoke on logout or password change.
- Always return the same message for wrong email or wrong password ("Invalid email or password").

```ts
// middleware/auth.ts
export const requireAuth: RequestHandler = async (req, res, next) => {
  const token = req.headers.authorization?.replace(/^Bearer /, "");
  try {
    const payload = jwt.verify(token ?? "", env.JWT_ACCESS_SECRET) as { sub: string; role: Role; tv: number };
    const user = await User.findById(payload.sub);
    if (!user || user.tokenVersion !== payload.tv) throw new Error();
    req.user = { id: user.id, role: user.role };
    next();
  } catch { res.status(401).json({ error: "Not signed in" }); }
};
// middleware/rbac.ts
export const requireRole = (...roles: Role[]): RequestHandler => (req, res, next) =>
  roles.includes(req.user!.role) ? next() : res.status(403).json({ error: "Not allowed" });
```
If you use cookies for admin requests, also add CSRF protection (double-submit token or `SameSite=Strict` plus an `X-Requested-With` header check). Using the Bearer header only avoids CSRF.

### Generic admin CRUD with validation and versions
```ts
// routes/admin/collections.ts
const collections = { trips: { Model: Trip, schema: tripSchema }, pages: { Model: Page, schema: pageSchema }, /* ... */ };

adminRouter.put("/:collection/:id", requireRole("owner", "editor"), async (req, res) => {
  const c = collections[req.params.collection]; if (!c) return res.sendStatus(404);
  const data = c.schema.partial().parse(req.body);             // reject unknown or invalid fields
  const before = await c.Model.findById(req.params.id);
  if (!before) return res.sendStatus(404);
  await Version.create({ collection: req.params.collection, docId: before.id, data: before.toObject(), savedBy: req.user!.id });
  await pruneVersions(req.params.collection, before.id, 30);
  Object.assign(before, data, { updatedBy: req.user!.id });
  await before.save();
  await audit(req, "update", req.params.collection, before.id);
  res.json(before);
});
adminRouter.post("/:collection/:id/publish", requireRole("owner", "editor"), async (req, res) => {
  /* set published: true, audit, then await revalidate() */
});
```
`restore/:versionId` copies the version's `data` back (after saving the current state as a new version).
Reuse the website's zod schemas (`pageSchema`, plus new ones for trips etc.) so that the server rejects anything the website would reject.

### Media uploads
```ts
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024, files: 1 },
  fileFilter: (_r, f, cb) => cb(null, ["image/jpeg", "image/png", "image/webp", "image/avif"].includes(f.mimetype)) });

router.post("/media", requireRole("owner", "editor"), upload.single("file"), async (req, res) => {
  const alt = z.string().min(1).max(300).parse(req.body.alt);
  const processed = await sharp(req.file!.buffer).rotate().resize({ width: 2400, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer();
  const result = await uploadToCloud(processed, { folder: "pahadibakra" });   // Cloudinary or S3/R2
  const media = await Media.create({ url: result.secure_url, publicId: result.public_id, alt, width: result.width, height: result.height, bytes: processed.length, mime: "image/webp", uploadedBy: req.user!.id });
  res.status(201).json({ id: media.id, url: media.url, alt, width: media.width, height: media.height });
});
```
Re-encoding with `sharp` strips metadata and defuses malicious files. Never trust the file extension or the client mime type alone.

### Revalidation
After `publish`/`unpublish`/`restore`, call `SITE_REVALIDATE_HOOK` (if set) so the host refreshes quickly. It is optional: the public cache is only 60 seconds.

## 7. Seeding the database from the website

The website can export everything it currently shows:
```bash
cd pahadi-bakra-revamped          # the website repo
npm run content:export            # writes mock-api/db/*.json
```
Copy `mock-api/db/*.json` to `pahadi-bakra-api/seed/` and write `src/scripts/seed.ts` that reads each file and runs `Model.updateOne({ slug }, doc, { upsert: true })` (published `true`). `settings.json`, `faqs.json` are single documents. Run `npm run seed` once. Create the first owner with a small script (`npm run create-owner -- email password`) and enable 2FA at first login.

## 8. Security checklist (do all of these)

- HTTPS only; HSTS via `helmet`; set `trust proxy` correctly so rate limits see real IPs.
- CORS limited to your two origins. No wildcard with credentials.
- `express-mongo-sanitize`, zod validation on every body, query and param; accept only strings from query strings.
- Rate limits: global (100 per 15 min per IP), login (5 per 15 min), enquiries (5 per minute).
- Passwords with argon2; account lockout; mandatory 2FA for owners; rotate refresh tokens; `tokenVersion` to log out everywhere.
- Strip HTML from all stored text. Content is plain text with arrays of paragraphs, so the website never renders raw HTML.
- Uploads: type and size limits, re-encode, store off-server, random file names.
- Least-privilege database user (read and write on one database only), Atlas IP allow-list, no `0.0.0.0/0` in production if you can avoid it.
- Secrets only in environment variables. Run `npm audit` in CI, keep dependencies updated.
- Generic error messages to clients, full errors only in logs (pino to Sentry).
- Audit log for every write; owners can view it.
- Daily automatic backups (Atlas) and a tested restore. Keep a weekly JSON export too.
- Never expose admin routes on the public domain's pages; the admin app has its own subdomain.

## 9. Deploying

1. Push the repo to GitHub. Create a Web Service on Render or Railway: build `npm ci && npm run build`, start `npm start`, health check `/api/health`.
2. Add the environment variables from section 4.
3. In Atlas, allow the host's outbound IPs (or use the host's private networking).
4. Point `api.pahadibakra.com` at the service (CNAME) and enable HTTPS.
5. Run the seed script once against the production database.
6. Test with `curl https://api.pahadibakra.com/api/trips`.

## 10. Connecting the website

In the website's host (Vercel) environment variables set `VITE_API_URL=https://api.pahadibakra.com`, then redeploy (the value is read at build time).
Update the website's Content-Security-Policy in `public/_headers` and `vercel.json`: add `https://api.pahadibakra.com` to `connect-src`, and your image CDN (for example `https://res.cloudinary.com`) to `img-src`.
Test: edit a page through the API, reload the website after about a minute, and confirm the change appears. Stop the API and confirm the website still loads (it falls back to bundled content).

## 11. Testing the server
- Unit tests for zod schemas and role checks (vitest).
- Integration tests with `supertest` and `mongodb-memory-server`: public routes never return drafts; editors cannot create users; viewers cannot write; invalid payloads return 422; a NoSQL injection attempt (`?region[$ne]=x`) is rejected.
- Before launch run an external scan (for example OWASP ZAP baseline) against staging.

## 12. Build order
1. Project, env validation, Mongo connection, health route.
2. Models and the seed script. Public GET routes. Point the website at it.
3. Auth (login, refresh, logout, roles, 2FA).
4. Admin CRUD with validation, versions, publish.
5. Media upload.
6. Enquiries: store, email, inbox routes.
7. Users, audit log, redirects, revalidation.
8. Hardening, tests, backups, deploy.
