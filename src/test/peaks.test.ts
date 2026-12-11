import { describe, it, expect } from "vitest";
import { peaks, valleys } from "@/data/peaks";
import { trips } from "@/data/trips";
import { images } from "@/data/images";
import { getPeaks, getValleys } from "@/api";
describe("Peak map data", () => {
  it("has unique slugs", () => {
    const slugs = peaks.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
  it("keeps every coordinate inside the Indian Himalaya", () => {
    for (const p of peaks) {
      expect(p.lat).toBeGreaterThan(30);
      expect(p.lat).toBeLessThan(37);
      expect(p.lng).toBeGreaterThan(74);
      expect(p.lng).toBeLessThan(80);
    }
  });
  it("links only to real trips, valleys and images", () => {
    for (const p of peaks) {
      expect(valleys.some((v) => v.id === p.valleyId)).toBe(true);
      p.tripSlugs.forEach((s) => expect(trips.some((t) => t.slug === s)).toBe(true));
      p.photos.forEach((k) => expect(Object.keys(images)).toContain(k));
    }
  });
  it("never publishes a video without a plausible id", () => {
    for (const v of peaks.flatMap((p) => p.videos))
      expect(v.provider === "youtube" ? /^[\w-]{6,20}$/.test(v.id) : /^\d{5,12}$/.test(v.id)).toBe(
        true,
      );
  });
  it("is served through the API layer", async () => {
    expect((await getPeaks()).length).toBe(peaks.length);
    expect((await getValleys()).length).toBe(valleys.length);
  });
});
