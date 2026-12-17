import { describe, expect, it } from "vitest";
import { absoluteUrl, pageHead } from "@/lib/seo";

describe("SEO metadata", () => {
  it("resolves relative paths to absolute canonical URLs", () => {
    expect(absoluteUrl("/")).toBe("https://pahadibakra.com/");
    expect(absoluteUrl("/climbs")).toBe("https://pahadibakra.com/climbs");
    expect(absoluteUrl("treks")).toBe("https://pahadibakra.com/treks");
  });

  it("emits absolute canonical, og:url, and og:image metadata", () => {
    const head = pageHead("The House of Explorers", "Expeditions", "/", "hero");
    expect(head.links).toEqual([{ rel: "canonical", href: "https://pahadibakra.com/" }]);

    const ogUrl = head.meta.find((m) => "property" in m && m.property === "og:url");
    expect(ogUrl).toEqual({ property: "og:url", content: "https://pahadibakra.com/" });

    const ogImage = head.meta.find((m) => "property" in m && m.property === "og:image");
    expect(ogImage).toBeDefined();
    expect((ogImage as { content: string }).content).toMatch(/^https:\/\/pahadibakra\.com\//);
  });
});
