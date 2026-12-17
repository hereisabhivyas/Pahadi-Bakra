import { writeFileSync } from "node:fs";
import { trips } from "../src/data/trips";
import { regionTripRecords } from "../src/data/regionTrips";
import { regions } from "../src/data/regions";
import { blogPosts } from "../src/data/blog";

const host = "https://pahadibakra.com";
const tripRoutePrefix = (type: "climb" | "trek" | "ski") =>
  type === "climb" ? "climbs" : type === "ski" ? "ski" : "treks";

const pages = [
  "/",
  "/climbs",
  "/treks",
  "/ski",
  "/regions",
  "/custom-journeys",
  "/preparation-guide",
  "/faq",
  "/our-approach",
  "/field-work/projects",
  "/field-work/chhattisgarh-climbing-initiative",
  "/field-work/collaborations",
  "/about",
  "/contact",
  "/blog",
  "/privacy-policy",
  "/terms-and-conditions",
  "/payment-policy",
  ...regions.map((r) => `/regions/${r.slug}`),
  ...trips.filter((t) => t.published).map((t) => `/${tripRoutePrefix(t.type)}/${t.slug}`),
  ...regionTripRecords.map((t) => `/${tripRoutePrefix(t.type)}/${t.slug}`),
  ...blogPosts.filter((p) => p.published).map((p) => `/blog/${p.slug}`),
];

const uniquePages = Array.from(new Set(pages));

writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${uniquePages.map((path) => `  <url><loc>${host}${path}</loc></url>`).join("\n")}\n</urlset>\n`,
);
