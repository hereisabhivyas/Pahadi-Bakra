import type { PageDoc } from "@/types";
import { approach } from "./support";
import { documentDefaults } from "./siteConfig";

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
];
