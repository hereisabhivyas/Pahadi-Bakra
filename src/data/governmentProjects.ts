import type { GovernmentProject } from "@/types";
import { documentDefaults } from "./siteConfig";
export const governmentProjects: GovernmentProject[] = [
  {
    slug: "deshdekha",
    name: "Development of Deshdekha Climbing Sector",
    description: "A community-run adventure sector in Jashpur, developed with government support.",
    image: "field",
  },
  {
    slug: "winter-wonderland",
    name: "Central India’s First Trail Running Event",
    description: "Winter Wonderland — a 30 km trail running event in Jashpur.",
    image: "treks",
  },
  {
    slug: "adventure-institute",
    name: "Rock Climbing & Adventure Institute",
    description: "The state’s first adventure institute, developed as a pilot initiative.",
    image: "climbs",
  },
  {
    slug: "rural-livelihood",
    name: "Rural Livelihood & Development Project",
    description: "Locally rooted opportunity across North and South Chhattisgarh.",
    image: "field",
  },
  {
    slug: "tribal-expedition",
    name: "Tribal Himalayan Alpine Climbing Expedition",
    description: "India’s first tribal-centric alpine expedition, in the Duhangan Valley.",
    image: "snow",
  },
  {
    slug: "udgam",
    name: "Cultural & Tourism Promotional Event",
    description: "UDGAM — connecting culture, communities and responsible tourism.",
    image: "hero",
  },
].map((p) => ({ ...documentDefaults, ...p, id: p.slug }));
