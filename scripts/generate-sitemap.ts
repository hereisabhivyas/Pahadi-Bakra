import { writeFileSync } from "node:fs";
import { trips } from "../src/data/trips";
const host = "https://pahadibakra.com";
const pages = [
  "/",
  "/climbs",
  "/treks",
  "/custom-journeys",
  "/ski",
  "/field-work/projects",
  "/field-work/chhattisgarh-climbing-initiative",
  "/field-work/collaborations",
  "/about",
  "/contact",
  ...trips
    .filter((t) => t.published)
    .map((t) => `/${t.type === "climb" ? "climbs" : "treks"}/${t.slug}`),
];
writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((path) => `<url><loc>${host}${path}</loc></url>`).join("\n")}</urlset>\n`,
);
