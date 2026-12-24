// Tiny JSON-backed stand-in for the real Express + MongoDB API. For local testing of the website only.
//   npm run content:export && npm run mock-api
// It implements the same public endpoints as docs/API.md. Never deploy it.
import { createServer } from "node:http";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL("./db/", import.meta.url));
const PORT = Number(process.env.PORT ?? 4000);
const ALLOWED = (
  process.env.ALLOWED_ORIGINS ?? "http://localhost:3000,http://localhost:5173"
).split(",");
const ALLOW_WRITE = process.env.MOCK_ALLOW_WRITE === "1";
const load = (name) => JSON.parse(readFileSync(`${dir}${name}.json`, "utf8"));
const published = (list) => list.filter((x) => x.published !== false);
const hits = new Map(); // naive per-IP rate limit for POST /enquiries

function send(res, status, body, origin) {
  const headers = {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control":
      status === 200 ? "public, max-age=0, s-maxage=60, stale-while-revalidate=300" : "no-store",
    "X-Content-Type-Options": "nosniff",
  };
  if (origin && ALLOWED.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
    headers["Vary"] = "Origin";
  }
  res.writeHead(status, headers);
  res.end(JSON.stringify(body));
}
const bySlug = (list, slug) => published(list).find((x) => x.slug === slug);

async function readBody(req) {
  let size = 0;
  const chunks = [];
  for await (const c of req) {
    size += c.length;
    if (size > 20_000) throw Object.assign(new Error("Too large"), { status: 413 });
    chunks.push(c);
  }
  return JSON.parse(Buffer.concat(chunks).toString() || "{}");
}

const required = ["firstName", "lastName", "email", "country", "regarding", "message"];
createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  const origin = req.headers.origin;
  if (req.method === "OPTIONS") {
    res.writeHead(204, {
      "Access-Control-Allow-Origin": ALLOWED.includes(origin ?? "") ? origin : "",
      "Access-Control-Allow-Methods": "GET,POST,PUT,OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "600",
    });
    return res.end();
  }
  try {
    if (!url.pathname.startsWith("/api/")) return send(res, 404, { error: "Not found" }, origin);
    const parts = url.pathname
      .replace(/^\/api\//, "")
      .split("/")
      .filter(Boolean);
    const [resource, slug] = parts;
    if (req.method === "GET") {
      if (resource === "health") return send(res, 200, { ok: true }, origin);
      if (resource === "trips") {
        const list = published(load("trips"));
        if (slug) {
          const t = list.find((x) => x.slug === slug);
          return t ? send(res, 200, t, origin) : send(res, 404, { error: "Not found" }, origin);
        }
        const type = url.searchParams.get("type");
        const region = url.searchParams.get("region");
        return send(
          res,
          200,
          list.filter(
            (t) =>
              (!type || t.type === type) &&
              (!region || t.region.includes(region) || t.regions?.includes(region)),
          ),
          origin,
        );
      }
      if (["blog", "pages"].includes(resource) && slug) {
        const item = bySlug(load(resource), slug);
        return item ? send(res, 200, item, origin) : send(res, 404, { error: "Not found" }, origin);
      }
      if (resource === "pages")
        return send(
          res,
          200,
          published(load("pages")).map(({ sections, ...p }) => p),
          origin,
        );
      if (
        [
          "regions",
          "guides",
          "projects",
          "government-projects",
          "blog",
          "peaks",
          "valleys",
          "testimonials",
        ].includes(resource)
      )
        return send(res, 200, published(load(resource)), origin);
      if (["settings", "faqs"].includes(resource)) return send(res, 200, load(resource), origin);
    }
    if (req.method === "POST" && resource === "enquiries") {
      const ip = req.socket.remoteAddress ?? "?";
      const recent = (hits.get(ip) ?? []).filter((t) => Date.now() - t < 60_000);
      if (recent.length >= 5) return send(res, 429, { error: "Too many requests" }, origin);
      hits.set(ip, [...recent, Date.now()]);
      const body = await readBody(req);
      if (body.website) return send(res, 200, { success: true }, origin); // honeypot: pretend success
      const missing = required.filter((k) => typeof body[k] !== "string" || !body[k].trim());
      if (missing.length || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(body.email) || body.consent !== true)
        return send(res, 422, { error: "Invalid enquiry", fields: missing }, origin);
      const file = `${dir}../enquiries.json`;
      const all = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : [];
      all.push({ ...body, receivedAt: new Date().toISOString() });
      writeFileSync(file, JSON.stringify(all, null, 2));
      return send(res, 201, { success: true }, origin);
    }
    // Test helper that imitates "an editor saved a change in the admin app".
    if (req.method === "PUT" && resource === "__dev" && ALLOW_WRITE) {
      const [, name, key] = parts;
      const body = await readBody(req);
      const list = load(name);
      const i = list.findIndex((x) => x.slug === key);
      if (i < 0) return send(res, 404, { error: "Not found" }, origin);
      list[i] = { ...list[i], ...body, updatedAt: new Date().toISOString() };
      writeFileSync(`${dir}${name}.json`, JSON.stringify(list, null, 2));
      return send(res, 200, list[i], origin);
    }
    return send(res, 404, { error: "Not found" }, origin);
  } catch (e) {
    return send(
      res,
      e.status ?? 400,
      { error: e.status === 413 ? "Payload too large" : "Bad request" },
      origin,
    );
  }
}).listen(PORT, () =>
  console.log(`Mock API on http://localhost:${PORT}  (writes ${ALLOW_WRITE ? "ON" : "off"})`),
);
