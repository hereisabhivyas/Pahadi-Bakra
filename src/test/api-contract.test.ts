import { afterEach, describe, expect, it, vi } from "vitest";
import { pageSchema, faqGroupsSchema } from "@/lib/content-schema";
import { pages } from "@/data/pages";
import { faqGroups } from "@/data/support";

const [first] = pages;
if (!first) throw new Error("bundled pages are missing");

describe("content contract", () => {
  it("accepts the bundled pages and FAQs", () => {
    for (const p of pages) expect(() => pageSchema.parse(p)).not.toThrow();
    expect(() => faqGroupsSchema.parse(faqGroups)).not.toThrow();
  });
  it("rejects dangerous or malformed content from the API", () => {
    const page = structuredClone(first);
    const bad = (mutate: (p: typeof page) => void) => {
      const copy = structuredClone(page);
      mutate(copy);
      return pageSchema.safeParse(copy).success;
    };
    expect(bad(() => {})).toBe(true);
    expect(
      bad(
        (p) =>
          ((p.sections[0] as { data: { image: unknown } }).data.image = {
            url: "javascript:alert(1)",
            alt: "x",
          }),
      ),
    ).toBe(false);
    expect(
      bad(
        (p) =>
          ((p.sections[7] as { data: { button: unknown } }).data.button = {
            label: "x",
            href: "http://insecure.example",
          }),
      ),
    ).toBe(false);
    expect(bad((p) => ((p.sections[0] as { type: string }).type = "script"))).toBe(false);
    expect(bad((p) => (p.slug = "Bad Slug!"))).toBe(false);
  });
});

describe("API client", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.resetModules();
  });
  async function client(fetchImpl: typeof fetch) {
    vi.stubEnv("VITE_API_URL", "https://api.example.test");
    vi.stubGlobal("fetch", fetchImpl);
    vi.resetModules();
    vi.spyOn(console, "warn").mockImplementation(() => {});
    return import("@/api");
  }
  const json = (body: unknown, status = 200) =>
    Promise.resolve(new Response(JSON.stringify(body), { status }));

  it("calls the documented endpoints", async () => {
    const urls: string[] = [];
    const api = await client((u) => {
      urls.push(String(u));
      return json([]);
    });
    await api.getTrips({ type: "ski", region: "miyar" });
    await api.getRegions();
    await api.getFaqs().catch(() => {});
    expect(urls).toContain("https://api.example.test/api/trips?type=ski&region=miyar");
    expect(urls).toContain("https://api.example.test/api/regions");
    expect(urls).toContain("https://api.example.test/api/faqs");
  });
  it("keeps the site up when the API fails", async () => {
    const api = await client(() => json({ error: "boom" }, 500));
    expect((await api.getRegions()).length).toBe(6);
    expect((await api.getPage("our-approach"))?.slug).toBe("our-approach");
  });
  it("does not hide a real 404", async () => {
    const api = await client(() => json({ error: "Not found" }, 404));
    expect(await api.getPage("missing")).toBeNull();
    expect(await api.getTripBySlug("missing")).toBeNull();
  });
  it("ignores a page that fails validation and uses bundled content", async () => {
    const api = await client(() => json({ slug: "our-approach", sections: [{ type: "script" }] }));
    expect((await api.getPage("our-approach"))?.sections.length).toBeGreaterThan(3);
  });
  it("uses bundled settings when the API response is missing social links", async () => {
    const api = await client(() => json({ id: "pahadi-bakra", tagline: "Incomplete settings" }));
    const settings = await api.getSettings();
    expect(settings.social).toHaveLength(4);
    expect(settings.tagline).toBe("The House of Explorers");
  });
  it("sends enquiries to POST /api/enquiries", async () => {
    let call: { url: string; method?: string } | undefined;
    const api = await client((u, init) => {
      call = { url: String(u), method: init?.method };
      return json({ success: true }, 201);
    });
    await api.submitEnquiry({
      firstName: "A",
      lastName: "B",
      email: "a@b.co",
      country: "India",
      regarding: "General Enquiry",
      message: "Hi",
      consent: true,
    } as never);
    expect(call).toEqual({ url: "https://api.example.test/api/enquiries", method: "POST" });
  });
});
