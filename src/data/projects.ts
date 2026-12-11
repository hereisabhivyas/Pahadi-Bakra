import type { Project } from "@/types";
import { documentDefaults } from "./siteConfig";
export const projects: Project[] = [
  {
    slug: "project-backyard",
    name: "Project Backyard",
    location: "Jashpur & Bastar, Chhattisgarh",
    description:
      "Rock climbing, trekking, biking tours and wildlife exploration. Building outdoor opportunities close to our own ground.",
    image: "field",
    status: "Current",
  },
  {
    slug: "project-miyar",
    name: "Project Miyar",
    location: "Miyar Valley, Himachal Pradesh",
    description:
      "Rock climbing, bouldering, trekking and alpinism in the granite landscapes of a remote Himalayan valley.",
    image: "treks",
    status: "Current",
  },
  {
    slug: "project-highland",
    name: "Project Highland",
    location: "Zanskar, Ladakh",
    description:
      "Rock climbing, bouldering and alpinism. Exploration and considered development in the high landscapes of Zanskar.",
    image: "hero",
    status: "Current",
  },
  {
    slug: "project-shergaon",
    name: "Project Shergaon",
    location: "Mount Abu Wildlife Sanctuary, Rajasthan",
    description:
      "Rock climbing, bouldering and wildlife exploration in an exceptional protected landscape.",
    image: "climbs",
    status: "Completed",
  },
].map((p) => ({
  ...documentDefaults,
  ...p,
  id: p.slug,
  status: p.status === "Completed" ? "Completed" : "Current",
}));
export const fieldCopy = {
  title: "Field work",
  projectsTitle: "Exploration with a longer view.",
  projectsIntro: "Exploration, development and long-term work across lesser-known landscapes.",
  collaborative:
    "Photographers, writers, filmmakers and outdoor brands: bring your perspective to the field. We welcome collaborative experiences grounded in curiosity and shared respect.",
  initiativeTitle: "Chhattisgarh Climbing Initiative",
  initiativeSubtitle: "Built from our own ground.",
  initiativeIntro:
    "Training local youth, opening routes and building adventure tourism that grows from within.",
  stats: [
    { value: "250+", label: "Bouldering problems" },
    { value: "40+", label: "Sport routes" },
    { value: "20+", label: "Traditional lines" },
    { value: "160+", label: "Kilometres of trails without tar roads" },
    { value: "5 + 2", label: "Hikes and multi-day treks" },
    { value: "3", label: "Local adventure companies; 2 owned by tribal youth" },
  ],
  sections: [
    {
      title: "The Land",
      text: "Chhattisgarh holds untouched terrain, remarkable rock and trails connecting communities and landscapes. Our work starts with listening to the people who know this ground best.",
    },
    {
      title: "The Intention",
      text: "Train local youth to global standards and create long-term opportunity. Adventure tourism should benefit local communities first, with ownership rooted in the place itself.",
    },
    {
      title: "The Work",
      text: "Route development, guide training and Leave No Trace practices go together. We work with local communities and administrations to build safe, low-impact outdoor experiences.",
    },
    {
      title: "The Outcome",
      text: "Locally owned adventure companies, trained guides, new routes and growing livelihoods. Tourism that grows from within, not an industry imposed from outside.",
    },
  ],
  deshdekha:
    "Chhattisgarh’s first dedicated adventure hub at Jashpur Nagar, run by the local tribal community with PCGI-certified guides, in collaboration with the state government and Jashpur administration.",
  jashpur: [
    "A government-supported adventure sector run by the local tribal community",
    "Promotional and adventure events with locals as primary beneficiaries",
    "Client access to newly formed local adventure companies",
    "India’s first tribal alpine-style Himalayan expedition",
  ],
  future: [
    { title: "Bastar", text: "River treks, sport climbing, highlining and stargazing." },
    { title: "Shishupal, Mahasamund", text: "Sport, traditional and multi-pitch climbing." },
  ],
  governmentTitle: "Government collaborations",
  governmentSubtitle: "Built on ground. Scaled with systems.",
  governmentIntro:
    "Working with district administrations and state institutions to turn field experience into lasting public benefit.",
  trusted:
    "Global standards adapted to Indian conditions, executed end to end. Our work connects planning, training, field execution and community ownership.",
};
