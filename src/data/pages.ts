import type { PageDoc } from "@/types";
import { approach, prepFitness, prepIntro, prepPacking, prepSections, skiCopy } from "./support";
import { copy, documentDefaults } from "./siteConfig";
import { customJourneys } from "./customJourneys";
import { fieldCopy } from "./projects";
import { legalPages } from "./legal";

/**
 * Pages built from sections. This is exactly the shape the API returns from GET /api/pages/:slug,
 * so the bundled copy below doubles as the seed for the database and as the offline fallback.
 */
const [planning, guides, safety, equipment, groups, community] = approach.blocks;
const block = (b: { title: string; text: string } | undefined) => ({
  title: b?.title ?? "",
  text: b?.text ?? "",
});

export const pages: PageDoc[] = [
  {
    ...documentDefaults,
    id: "page-our-approach",
    slug: "our-approach",
    title: "Our approach",
    seo: { title: approach.seoTitle, description: approach.seoDescription, image: "field" },
    sections: [
      {
        id: "ap-hero",
        type: "hero",
        visible: true,
        data: {
          eyebrow: "Our approach",
          title: approach.heroTitle,
          subtitle: approach.heroSub,
          image: "field",
        },
      },
      {
        id: "ap-statement",
        type: "richText",
        visible: true,
        data: {
          eyebrow: "How we work",
          size: "lead",
          body: [
            "We do not try to be the biggest operator. We try to be precise, reliable and honest, with experienced leaders, structured planning and disciplined execution.",
          ],
        },
      },
      {
        id: "ap-planning",
        type: "imageText",
        visible: true,
        data: {
          heading: block(planning).title,
          body: [block(planning).text],
          image: "custom",
          icon: "route",
          number: "01",
        },
      },
      {
        id: "ap-guides",
        type: "imageText",
        visible: true,
        data: {
          heading: block(guides).title,
          body: [block(guides).text],
          image: "toti",
          icon: "users",
          number: "02",
          flip: true,
        },
      },
      {
        id: "ap-safety",
        type: "imageText",
        visible: true,
        data: {
          heading: block(safety).title,
          body: [block(safety).text],
          image: "snow",
          icon: "shield",
          number: "03",
        },
      },
      {
        id: "ap-more",
        type: "cards",
        visible: true,
        data: {
          eyebrow: "And also",
          heading: "Three more things we hold to.",
          items: [
            { ...block(equipment), image: "customComfort", icon: "backpack", number: "04" },
            { ...block(groups), image: "customSupport", icon: "footprints", number: "05" },
            { ...block(community), image: "field", icon: "leaf", number: "06" },
          ],
        },
      },
      {
        id: "ap-numbers",
        type: "stats",
        visible: true,
        data: {
          items: [
            { value: "2018", label: "The year we started" },
            { value: "6", label: "Regions we work in" },
            { value: "4 to 8", label: "Guests on a trek" },
            { value: "3 to 5", label: "Guests on a serious climb" },
          ],
        },
      },
      {
        id: "ap-cta",
        type: "cta",
        visible: true,
        data: {
          title: approach.ctaTitle,
          text: approach.ctaText,
          button: { label: "Contact us", href: "/contact" },
        },
      },
    ],
  },
  {
    ...documentDefaults,
    id: "page-custom-journeys",
    slug: "custom-journeys",
    title: customJourneys.title,
    seo: {
      title: customJourneys.title,
      description: "Private climbs, treks, courses and tailored logistics built around your team.",
      image: "customBanner",
    },
    sections: [
      {
        id: "cj-hero",
        type: "hero",
        visible: true,
        data: {
          title: customJourneys.title,
          image: "customBanner",
        },
      },
      {
        id: "cj-intro",
        type: "richText",
        visible: true,
        data: {
          size: "lead",
          body: [customJourneys.intro.join(" "), ...customJourneys.paragraphs],
        },
      },
      {
        id: "cj-gallery",
        type: "gallery",
        visible: true,
        data: {
          heading: "Custom journeys photographs",
          images: customJourneys.gallery,
        },
      },
      ...customJourneys.sections.map((section, index) => ({
        id: `cj-section-${index + 1}`,
        type: "imageText" as const,
        visible: true,
        data: {
          heading: section.title,
          body: section.paragraphs,
          image: section.image,
          flip: index % 2 === 1,
        },
      })),
      {
        id: "cj-cta",
        type: "cta",
        visible: true,
        data: {
          title: customJourneys.ctaTitle,
          button: { label: customJourneys.ctaButton, href: "/contact" },
        },
      },
    ],
  },
  {
    ...documentDefaults,
    id: "page-chhattisgarh-climbing-initiative",
    slug: "chhattisgarh-climbing-initiative",
    title: fieldCopy.initiativeTitle,
    seo: {
      title: fieldCopy.initiativeTitle,
      description:
        "Community-led climbing development, local guide training and adventure opportunities in Chhattisgarh.",
      image: "field",
    },
    sections: [
      {
        id: "cci-hero",
        type: "hero",
        visible: true,
        data: {
          eyebrow: "Community-led exploration",
          title: fieldCopy.initiativeTitle,
          subtitle: fieldCopy.initiativeSubtitle,
          image: "field",
        },
      },
      {
        id: "cci-stats",
        type: "stats",
        visible: true,
        data: { items: fieldCopy.stats },
      },
      {
        id: "cci-sections",
        type: "cards",
        visible: true,
        data: {
          items: fieldCopy.sections.map((s) => ({ title: s.title, text: s.text })),
        },
      },
      {
        id: "cci-deshdekha",
        type: "imageText",
        visible: true,
        data: {
          heading: "Deshdekha Climbing Sector",
          body: [fieldCopy.deshdekha, ...fieldCopy.jashpur],
          image: "field",
        },
      },
      {
        id: "cci-future",
        type: "cards",
        visible: true,
        data: {
          eyebrow: "The next chapter",
          heading: "Future locations.",
          items: fieldCopy.future.map((f) => ({ title: f.title, text: f.text })),
        },
      },
      {
        id: "cci-cta",
        type: "cta",
        visible: true,
        data: {
          title: "Build opportunity from the ground up.",
          button: { label: "Contact us", href: "/contact" },
        },
      },
    ],
  },
  {
    ...documentDefaults,
    id: "page-preparation-guide",
    slug: "preparation-guide",
    title: "Preparation guide",
    seo: {
      title: "How to prepare for a Himalayan trek, climb or ski trip",
      description:
        "Fitness, altitude, gear, insurance and documents: what to do before your trip with Pahadi Bakra.",
      image: "treks",
    },
    sections: [
      {
        id: "prep-hero",
        type: "hero",
        visible: true,
        data: {
          eyebrow: "Plan your trip",
          title: "Preparation guide",
          subtitle:
            "Fitness, altitude, gear, insurance and documents: what to do before your trip.",
          image: "treks",
        },
      },
      {
        id: "prep-intro",
        type: "richText",
        visible: true,
        data: {
          size: "lead",
          body: [prepIntro],
        },
      },
      {
        id: "prep-fitness",
        type: "cards",
        visible: true,
        data: {
          eyebrow: "fitness",
          heading: prepSections[0]?.title ?? "1. Fitness",
          items: prepFitness.map((f) => ({
            title: f.level,
            text: `${f.means} || ${f.train}`,
          })),
        },
      },
      ...prepSections
        .filter((s) => s.id !== "fitness" && s.id !== "packing")
        .map((s) => ({
          id: `prep-${s.id}`,
          type: "richText" as const,
          visible: true,
          data: {
            eyebrow: s.id,
            heading: s.title,
            body: s.body ? [s.body] : [],
          },
        })),
      {
        id: "prep-packing",
        type: "cards",
        visible: true,
        data: {
          eyebrow: "packing",
          heading: prepSections.find((s) => s.id === "packing")?.title ?? "4. Packing list (all trips)",
          items: prepPacking.map((p) => ({
            title: p.group,
            text: p.items,
          })),
        },
      },
      {
        id: "prep-cta",
        type: "cta",
        visible: true,
        data: {
          title: "Ready! Book Now",
          button: { label: "Book now", href: "/contact" },
        },
      },
    ],
  },
  {
    ...documentDefaults,
    id: "page-ski",
    slug: "ski",
    title: copy.ski.title,
    seo: {
      title: skiCopy.seoTitle,
      description: skiCopy.seoDescription,
      image: "treks",
    },
    sections: [
      {
        id: "ski-hero",
        type: "hero",
        visible: true,
        data: {
          eyebrow: "Coming soon",
          title: copy.ski.title,
          subtitle: copy.ski.description,
          image: "treks",
        },
      },
      {
        id: "ski-hub",
        type: "richText",
        visible: true,
        data: {
          eyebrow: "Ski tours",
          heading: skiCopy.heroTitle,
          body: [skiCopy.heroSub, skiCopy.intro],
        },
      },
      {
        id: "ski-details",
        type: "cards",
        visible: true,
        data: {
          items: [
            { title: skiCopy.forWhoTitle, text: skiCopy.forWho },
            { title: skiCopy.safetyTitle, text: skiCopy.safety },
          ],
        },
      },
      {
        id: "ski-cta",
        type: "cta",
        visible: true,
        data: {
          title: "Interested in future ski trips?",
          button: { label: "Contact our team", href: "/contact" },
        },
      },
    ],
  },
  {
    ...documentDefaults,
    id: "page-privacy-policy",
    slug: "privacy-policy",
    title: legalPages.privacy.title,
    seo: {
      title: legalPages.privacy.title,
      description: legalPages.privacy.description,
      image: "hero",
      noindex: true,
    },
    sections: [
      {
        id: "privacy-hero",
        type: "hero",
        visible: true,
        data: {
          eyebrow: "Company policies",
          title: legalPages.privacy.title,
          subtitle: legalPages.privacy.description,
        },
      },
      {
        id: "privacy-sections",
        type: "cards",
        visible: true,
        data: {
          items: legalPages.privacy.sections.map((s) => ({ title: s.title, text: s.text })),
        },
      },
    ],
  },
  {
    ...documentDefaults,
    id: "page-terms-and-conditions",
    slug: "terms-and-conditions",
    title: legalPages.terms.title,
    seo: {
      title: legalPages.terms.title,
      description: legalPages.terms.description,
      image: "hero",
      noindex: true,
    },
    sections: [
      {
        id: "terms-hero",
        type: "hero",
        visible: true,
        data: {
          eyebrow: "Company policies",
          title: legalPages.terms.title,
          subtitle: legalPages.terms.description,
        },
      },
      {
        id: "terms-sections",
        type: "cards",
        visible: true,
        data: {
          items: legalPages.terms.sections.map((s) => ({ title: s.title, text: s.text })),
        },
      },
    ],
  },
  {
    ...documentDefaults,
    id: "page-payment-policy",
    slug: "payment-policy",
    title: legalPages.payment.title,
    seo: {
      title: legalPages.payment.title,
      description: legalPages.payment.description,
      image: "hero",
      noindex: true,
    },
    sections: [
      {
        id: "payment-hero",
        type: "hero",
        visible: true,
        data: {
          eyebrow: "Company policies",
          title: legalPages.payment.title,
          subtitle: legalPages.payment.description,
        },
      },
      {
        id: "payment-sections",
        type: "cards",
        visible: true,
        data: {
          items: legalPages.payment.sections.map((s) => ({ title: s.title, text: s.text })),
        },
      },
    ],
  },
];
