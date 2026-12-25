import { queryOptions } from "@tanstack/react-query";
import { documentDefaults } from "@/data/siteConfig";
import { submitEnquiryByEmail } from "./submit-enquiry";
import { ApiError, apiUrl, request, withFallback } from "./http";
import { faqGroupsSchema, pageSchema, siteConfigSchema } from "@/lib/content-schema";
import type {
  Enquiry,
  Trip,
  Guide,
  Project,
  GovernmentProject,
  TripType,
  BlogPost,
  Peak,
  Valley,
  Region,
  SiteConfig,
  PageDoc,
  FaqGroup,
  Testimonial,
} from "@/types";

/**
 * Every call below maps to one REST endpoint (documented in docs/API.md).
 * With VITE_API_URL unset the site renders from typed bundled content; with it set, from the API.
 * Public endpoints only return published content. Admin endpoints are never called from this app.
 */
type TripFilters = { type?: TripType; region?: string };

async function localTrips(): Promise<Trip[]> {
  const [{ trips }, { regionTripRecords }] = await Promise.all([
    import("@/data/trips"),
    import("@/data/regionTrips"),
  ]);
  return [
    ...trips,
    ...regionTripRecords.map((trip) => ({ ...documentDefaults, id: trip.slug, ...trip })),
  ];
}

async function notFoundAsNull<T>(fn: () => Promise<T>): Promise<T | null> {
  try {
    return await fn();
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

function activePreviewToken(): string | null {
  if (typeof window === "undefined") return null;
  const token = new URLSearchParams(window.location.search).get("preview")?.trim();
  return token || null;
}

async function fetchPreviewDoc<T>(token: string): Promise<T | null> {
  if (!apiUrl) return null;
  try {
    return await request<T>(`preview/${encodeURIComponent(token)}`);
  } catch {
    return null;
  }
}

export async function getTrips(filters: TripFilters = {}): Promise<Trip[]> {
  const params = new URLSearchParams();
  if (filters.type) params.set("type", filters.type);
  if (filters.region) params.set("region", filters.region);
  const query = params.toString();
  return withFallback<Trip[]>(`trips${query ? `?${query}` : ""}`, async () =>
    (await localTrips()).filter(
      (t) =>
        t.published &&
        (!filters.type || t.type === filters.type) &&
        (!filters.region ||
          t.region.includes(filters.region) ||
          t.regions?.includes(filters.region)),
    ),
  );
}

export async function getTripBySlug(slug: string): Promise<Trip | null> {
  const preview = activePreviewToken();
  if (preview) {
    const doc = await fetchPreviewDoc<Trip>(preview);
    if (doc && doc.slug === slug) return doc;
  }
  if (!apiUrl) return (await localTrips()).find((t) => t.slug === slug && t.published) ?? null;
  return notFoundAsNull(() =>
    withFallback<Trip>(`trips/${encodeURIComponent(slug)}`, async () => {
      const found = (await localTrips()).find((t) => t.slug === slug && t.published);
      if (!found) throw new ApiError("Not found", 404);
      return found;
    }),
  );
}

export const getRegions = (): Promise<Region[]> =>
  withFallback("regions", async () => (await import("@/data/regions")).regions);

export const getGuides = (): Promise<Guide[]> =>
  withFallback("guides", async () =>
    (await import("@/data/guides")).guides.filter((g) => g.published),
  );

export const getProjects = (): Promise<Project[]> =>
  withFallback("projects", async () =>
    (await import("@/data/projects")).projects.filter((p) => p.published),
  );

export const getGovernmentProjects = (): Promise<GovernmentProject[]> =>
  withFallback("government-projects", async () =>
    (await import("@/data/governmentProjects")).governmentProjects.filter((p) => p.published),
  );

export const getBlogPosts = (): Promise<BlogPost[]> =>
  withFallback("blog", async () =>
    (await import("@/data/blog")).blogPosts
      .filter((p) => p.published)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
  );

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  const preview = activePreviewToken();
  if (preview) {
    const doc = await fetchPreviewDoc<BlogPost>(preview);
    if (doc && doc.slug === slug) return doc;
  }
  const local = async () => {
    const found = (await import("@/data/blog")).blogPosts.find(
      (p) => p.slug === slug && p.published,
    );
    if (!found) throw new ApiError("Not found", 404);
    return found;
  };
  return notFoundAsNull(() => withFallback<BlogPost>(`blog/${encodeURIComponent(slug)}`, local));
}

export const getPeaks = (): Promise<Peak[]> =>
  withFallback("peaks", async () =>
    (await import("@/data/peaks")).peaks.filter((p) => p.published),
  );

export const getValleys = (): Promise<Valley[]> =>
  withFallback("valleys", async () =>
    (await import("@/data/peaks")).valleys.filter((v) => v.published),
  );

export const getSettings = (): Promise<SiteConfig> =>
  withFallback(
    "settings",
    async () => (await import("@/data/siteConfig")).siteConfig,
    (data) => siteConfigSchema.parse(data),
  );

export const getFaqs = (): Promise<FaqGroup[]> =>
  withFallback(
    "faqs",
    async () => (await import("@/data/support")).faqGroups,
    (data) => faqGroupsSchema.parse(data),
  );

export const getTestimonials = (): Promise<Testimonial[]> =>
  withFallback("testimonials", async () =>
    (await import("@/data/testimonials")).testimonials.filter((t) => t.published),
  );

/** A page built from sections. Returns null if no published page has that slug. */
export async function getPage(slug: string): Promise<PageDoc | null> {
  const preview = activePreviewToken();
  if (preview) {
    const doc = await fetchPreviewDoc<unknown>(preview);
    if (doc) {
      const parsed = pageSchema.safeParse(doc);
      if (parsed.success && parsed.data.slug === slug) return parsed.data as PageDoc;
    }
  }
  const local = async () => {
    const found = (await import("@/data/pages")).pages.find((p) => p.slug === slug && p.published);
    if (!found) throw new ApiError("Not found", 404);
    return found;
  };
  return notFoundAsNull(() =>
    withFallback<PageDoc>(
      `pages/${encodeURIComponent(slug)}`,
      local,
      (data) => pageSchema.parse(data) as PageDoc,
    ),
  );
}

export async function submitEnquiry(data: Enquiry): Promise<{ success: boolean }> {
  if (apiUrl)
    return request<{ success: boolean }>("enquiries", {
      method: "POST",
      body: JSON.stringify(data),
    });
  return submitEnquiryByEmail({ data });
}

const stale = 300000;
export const tripsQuery = (filters: TripFilters = {}) =>
  queryOptions({
    queryKey: ["trips", filters],
    queryFn: () => getTrips(filters),
    staleTime: stale,
  });
export const tripQuery = (slug: string) =>
  queryOptions({ queryKey: ["trip", slug], queryFn: () => getTripBySlug(slug), staleTime: stale });
export const regionsQuery = queryOptions({
  queryKey: ["regions"],
  queryFn: getRegions,
  staleTime: stale,
});
export const guidesQuery = queryOptions({
  queryKey: ["guides"],
  queryFn: getGuides,
  staleTime: stale,
});
export const projectsQuery = queryOptions({
  queryKey: ["projects"],
  queryFn: getProjects,
  staleTime: stale,
});
export const governmentQuery = queryOptions({
  queryKey: ["government-projects"],
  queryFn: getGovernmentProjects,
  staleTime: stale,
});
export const blogQuery = queryOptions({
  queryKey: ["blog"],
  queryFn: getBlogPosts,
  staleTime: stale,
});
export const blogPostQuery = (slug: string) =>
  queryOptions({ queryKey: ["blog", slug], queryFn: () => getBlogPost(slug), staleTime: stale });
export const peaksQuery = queryOptions({
  queryKey: ["peaks"],
  queryFn: getPeaks,
  staleTime: stale,
});
export const valleysQuery = queryOptions({
  queryKey: ["valleys"],
  queryFn: getValleys,
  staleTime: stale,
});
export const settingsQuery = queryOptions({
  queryKey: ["settings"],
  queryFn: getSettings,
  staleTime: stale,
});
export const faqsQuery = queryOptions({ queryKey: ["faqs"], queryFn: getFaqs, staleTime: stale });
export const testimonialsQuery = queryOptions({
  queryKey: ["testimonials"],
  queryFn: getTestimonials,
  staleTime: stale,
});
export const pageQuery = (slug: string) =>
  queryOptions({ queryKey: ["page", slug], queryFn: () => getPage(slug), staleTime: stale });
