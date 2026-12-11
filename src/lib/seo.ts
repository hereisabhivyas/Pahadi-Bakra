import { imageFor } from "@/data/images";
import { siteConfig } from "@/data/siteConfig";
export function pageHead(
  title: string,
  description: string,
  path: string,
  imageKey?: string,
  noindex = false,
) {
  const fullTitle = `${title} | Pahadi Bakra Adventure`;
  const image = imageKey ? imageFor(imageKey).src : undefined;
  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image?.startsWith("https://")
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
      ...(noindex ? [{ name: "robots", content: "noindex, nofollow" }] : []),
    ],
    links: [{ rel: "canonical", href: path }],
  };
}
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: siteConfig.name,
  url: "https://pahadibakra.com",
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
