import type { BlogPost } from "@/types";
// Sample posts shown until the owner's server supplies real ones through /api/blog.
export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    slug: "why-we-climb-in-small-teams",
    createdAt: "2026-09-01",
    updatedAt: "2026-09-01",
    published: true,
    title: "Why we climb in small teams",
    excerpt:
      "Fewer people on the rope means better decisions, more time with your guide and a lighter footprint on the mountain.",
    image: "climbs",
    author: "Pahadi Bakra team",
    body: [
      "Small teams move with intent. Every climbing partner is known, every decision is talked through, and the pace is set by the mountain rather than by the group size.",
      "It also means a lighter footprint on fragile high camps, and more room for the quiet moments that make a journey worth remembering.",
    ],
  },
  {
    id: "b2",
    slug: "preparing-for-your-first-himalayan-trek",
    createdAt: "2026-08-12",
    updatedAt: "2026-08-12",
    published: true,
    title: "Preparing for your first Himalayan trek",
    excerpt: "A calm, practical guide to fitness, acclimatisation and kit before you set off.",
    image: "treks",
    author: "Pahadi Bakra team",
    body: [
      "Start training eight to ten weeks ahead with steady uphill walking under a light pack.",
      "On the trail, walk slowly, drink often and tell your guide early if something feels wrong. The mountain will be there tomorrow.",
    ],
  },
];
