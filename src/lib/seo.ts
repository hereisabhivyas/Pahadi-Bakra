import { assetFor } from "@/data/images";
import type { ImageInput } from "@/types";
import { siteConfig } from "@/data/siteConfig";

const DEFAULT_SITE_URL = "https://pahadibakra.com";

function getSiteOrigin(): string {
  const configured = import.meta.env["VITE_SITE_URL"]?.trim();
  const base = configured && /^https?:\/\//i.test(configured) ? configured : DEFAULT_SITE_URL;
  return base.replace(/\/$/, "");
}

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const origin = getSiteOrigin();
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${origin}/` : `${origin}${normalized}`;
}

export function pageHead(
  title: string,
  description: string,
  path: string,
  imageKey?: ImageInput,
  noindex = false,
) {
  const fullTitle = `${title} | Pahadi Bakra Adventure`;
  const canonical = absoluteUrl(path);
  const rawImage = imageKey ? assetFor(imageKey).src : undefined;
  const image = rawImage && !rawImage.startsWith("data:") ? absoluteUrl(rawImage) : undefined;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: canonical },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
      ...(noindex ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    ],
    links: [{ rel: "canonical", href: canonical }],
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: siteConfig.name,
  url: DEFAULT_SITE_URL,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address,
    addressLocality: "Bilaspur",
    addressRegion: "Chhattisgarh",
    addressCountry: "IN",
  },
  foundingDate: "2018",
};
