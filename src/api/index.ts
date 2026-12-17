import { queryOptions } from "@tanstack/react-query";
import { documentDefaults } from "@/data/siteConfig";
import { submitEnquiryByEmail } from "./submit-enquiry";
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
} from "@/types";

const apiUrl = import.meta.env["VITE_API_URL"]?.replace(/\/$/, "");

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(`${apiUrl}/api/${path}`, {
      ...init,
      signal: controller.signal,
      headers: { "Content-Type": "application/json", ...init?.headers },
    });
    if (!response.ok)
      throw new Error("Unable to reach our team. Please try again or contact us directly.");
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

// API switch: setting VITE_API_URL replaces typed local content with the external /api endpoints.
export async function getTrips(
  filters: { type?: TripType; region?: string } = {},
): Promise<Trip[]> {
  if (apiUrl) {
    const params = new URLSearchParams();
    if (filters.type) params.set("type", filters.type);
    if (filters.region) params.set("region", filters.region);
    return request<Trip[]>(`trips?${params}`);
  }
  const [{ trips }, { regionTripRecords }] = await Promise.all([
    import("@/data/trips"),
    import("@/data/regionTrips"),
  ]);
  const allTrips: Trip[] = [
    ...trips,
    ...regionTripRecords.map((trip) => ({
      ...documentDefaults,
      id: trip.slug,
      ...trip,
    })),
  ];
  return allTrips.filter(
    (t) =>
      t.published &&
      (!filters.type || t.type === filters.type) &&
      (!filters.region || t.region.includes(filters.region) || t.regions?.includes(filters.region)),
  );
}

export async function getTripBySlug(slug: string): Promise<Trip | null> {
  if (apiUrl) return request<Trip>(`trips/${encodeURIComponent(slug)}`);
  return (await getTrips()).find((t) => t.slug === slug && t.published) ?? null;
}

export async function getRegions(): Promise<Region[]> {
  if (apiUrl) return request<Region[]>("regions");
  const { regions } = await import("@/data/regions");
  return regions;
}

export async function getGuides(): Promise<Guide[]> {
  if (apiUrl) return request<Guide[]>("guides");
  const { guides } = await import("@/data/guides");
  return guides.filter((g) => g.published);
}

export async function getProjects(): Promise<Project[]> {
  if (apiUrl) return request<Project[]>("projects");
  const { projects } = await import("@/data/projects");
  return projects.filter((p) => p.published);
}

export async function getGovernmentProjects(): Promise<GovernmentProject[]> {
  if (apiUrl) return request<GovernmentProject[]>("government-projects");
  const { governmentProjects } = await import("@/data/governmentProjects");
  return governmentProjects.filter((p) => p.published);
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  if (apiUrl) return request<BlogPost[]>("blog");
  const { blogPosts } = await import("@/data/blog");
  return blogPosts
    .filter((p) => p.published)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function getBlogPost(slug: string): Promise<BlogPost | null> {
  if (apiUrl) return request<BlogPost>(`blog/${encodeURIComponent(slug)}`);
  const { blogPosts } = await import("@/data/blog");
  return blogPosts.find((p) => p.slug === slug && p.published) ?? null;
}

export async function getPeaks(): Promise<Peak[]> {
  if (apiUrl) return request<Peak[]>("peaks");
  const { peaks } = await import("@/data/peaks");
  return peaks.filter((p) => p.published);
}

export async function getValleys(): Promise<Valley[]> {
  if (apiUrl) return request<Valley[]>("valleys");
  const { valleys } = await import("@/data/peaks");
  return valleys.filter((v) => v.published);
}

export async function submitEnquiry(data: Enquiry): Promise<{ success: boolean }> {
  if (apiUrl) {
    return request<{ success: boolean }>("enquiries", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  return submitEnquiryByEmail({ data });
}

export const tripsQuery = (filters: { type?: TripType; region?: string } = {}) =>
  queryOptions({
    queryKey: ["trips", filters],
    queryFn: () => getTrips(filters),
    staleTime: 300000,
  });
export const regionsQuery = queryOptions({
  queryKey: ["regions"],
  queryFn: getRegions,
  staleTime: 300000,
});
export const tripQuery = (slug: string) =>
  queryOptions({ queryKey: ["trip", slug], queryFn: () => getTripBySlug(slug), staleTime: 300000 });
export const guidesQuery = queryOptions({
  queryKey: ["guides"],
  queryFn: getGuides,
  staleTime: 300000,
});
export const projectsQuery = queryOptions({
  queryKey: ["projects"],
  queryFn: getProjects,
  staleTime: 300000,
});
export const governmentQuery = queryOptions({
  queryKey: ["government-projects"],
  queryFn: getGovernmentProjects,
  staleTime: 300000,
});
export const blogQuery = queryOptions({
  queryKey: ["blog"],
  queryFn: getBlogPosts,
  staleTime: 300000,
});
export const blogPostQuery = (slug: string) =>
  queryOptions({ queryKey: ["blog", slug], queryFn: () => getBlogPost(slug), staleTime: 300000 });
export const peaksQuery = queryOptions({
  queryKey: ["peaks"],
  queryFn: getPeaks,
  staleTime: 300000,
});
export const valleysQuery = queryOptions({
  queryKey: ["valleys"],
  queryFn: getValleys,
  staleTime: 300000,
});
