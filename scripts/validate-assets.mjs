import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const imageMap = readFileSync(resolve(root, "src/data/images.ts"), "utf8");
const importPattern = /from ["']@\/assets\/([^"']+)["']/g;
const invalid = [];

for (const match of imageMap.matchAll(importPattern)) {
  const assetPath = resolve(root, "src/assets", match[1]);
  if (!existsSync(assetPath)) {
    invalid.push(`${match[1]} is missing`);
    continue;
  }
  if (!/\.(avif|webp|svg)$/i.test(match[1])) {
    invalid.push(`${match[1]} is not an approved web asset format`);
  }
  if (statSync(assetPath).size > 2_000_000) {
    invalid.push(`${match[1]} is larger than the 2 MB asset budget`);
  }
}

if (invalid.length > 0) {
  console.error(`Invalid image assets:\n${invalid.map((asset) => `- ${asset}`).join("\n")}`);
  process.exitCode = 1;
} else {
  console.log("All image imports in src/data/images.ts resolve to existing files.");
}
