/**
 * Exports all bundled content as JSON in the exact shape the API serves.
 * Use it to (1) seed the real MongoDB database and (2) feed the mock API for local testing.
 *   npm run content:export
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { documentDefaults, siteConfig } from "../src/data/siteConfig";
import { trips } from "../src/data/trips";
import { regionTripRecords } from "../src/data/regionTrips";
import { regions } from "../src/data/regions";
import { guides } from "../src/data/guides";
import { projects } from "../src/data/projects";
import { governmentProjects } from "../src/data/governmentProjects";
import { blogPosts } from "../src/data/blog";
import { peaks, valleys } from "../src/data/peaks";
import { pages } from "../src/data/pages";
import { faqGroups } from "../src/data/support";
import { testimonials } from "../src/data/testimonials";

const out = new URL("../mock-api/db/", import.meta.url).pathname;
mkdirSync(out, { recursive: true });
const allTrips = [
  ...trips,
  ...regionTripRecords.map((t) => ({ ...documentDefaults, id: t.slug, ...t })),
];
const files: Record<string, unknown> = {
  trips: allTrips,
  regions,
  guides,
  projects,
  "government-projects": governmentProjects,
  blog: blogPosts,
  peaks,
  valleys,
  settings: siteConfig,
  pages,
  faqs: faqGroups,
  testimonials,
};
for (const [name, data] of Object.entries(files)) {
  writeFileSync(`${out}${name}.json`, JSON.stringify(data, null, 2));
  console.log(`${name}.json`, Array.isArray(data) ? `${data.length} items` : "1 document");
}
