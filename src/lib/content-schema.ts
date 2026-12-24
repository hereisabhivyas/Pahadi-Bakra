import { z } from "zod";

/**
 * Runtime contract for content that arrives from the API.
 * The admin app and the server should validate with the same shapes (see docs/API.md).
 * Anything that fails validation is rejected, so a bad edit can never break a page.
 */
const safeUrl = z
  .string()
  .max(2048)
  .refine(
    (u) => u.startsWith("/") || /^https:\/\//.test(u),
    "Only https or site-relative URLs are allowed",
  );
export const mediaRefSchema = z.object({
  url: safeUrl,
  alt: z.string().min(1).max(300),
  width: z.number().int().positive().optional(),
  height: z.number().int().positive().optional(),
});
const imageInput = z.union([z.string().min(1).max(80), mediaRefSchema]);
const text = z.string().max(5000);
const short = z.string().max(300);
const button = z.object({ label: short, href: safeUrl });
const icon = z
  .enum([
    "route",
    "users",
    "shield",
    "backpack",
    "footprints",
    "leaf",
    "mountain",
    "compass",
    "calendar",
    "map",
  ])
  .optional();
const base = { id: z.string().min(1).max(60), visible: z.boolean() };

export const sectionSchema = z.discriminatedUnion("type", [
  z.object({
    ...base,
    type: z.literal("hero"),
    data: z.object({
      eyebrow: short.optional(),
      title: short,
      subtitle: text.optional(),
      image: imageInput.optional(),
      buttons: z.array(button).max(3).optional(),
    }),
  }),
  z.object({
    ...base,
    type: z.literal("richText"),
    data: z.object({
      eyebrow: short.optional(),
      heading: short.optional(),
      body: z.array(text).max(30),
      size: z.enum(["normal", "lead"]).optional(),
    }),
  }),
  z.object({
    ...base,
    type: z.literal("imageText"),
    data: z.object({
      heading: short,
      body: z.array(text).max(20),
      image: imageInput,
      icon,
      number: z.string().max(8).optional(),
      flip: z.boolean().optional(),
    }),
  }),
  z.object({
    ...base,
    type: z.literal("cards"),
    data: z.object({
      eyebrow: short.optional(),
      heading: short.optional(),
      items: z
        .array(
          z.object({
            title: short,
            text,
            image: imageInput.optional(),
            icon,
            number: z.string().max(8).optional(),
          }),
        )
        .max(12),
    }),
  }),
  z.object({
    ...base,
    type: z.literal("stats"),
    data: z.object({
      items: z.array(z.object({ value: z.string().max(20), label: short })).max(8),
    }),
  }),
  z.object({
    ...base,
    type: z.literal("quote"),
    data: z.object({ text, author: short.optional() }),
  }),
  z.object({
    ...base,
    type: z.literal("gallery"),
    data: z.object({ heading: short.optional(), images: z.array(imageInput).max(30) }),
  }),
  z.object({
    ...base,
    type: z.literal("tripGrid"),
    data: z.object({
      eyebrow: short.optional(),
      heading: short,
      tripType: z.enum(["climb", "trek", "ski"]).optional(),
      region: z.string().max(60).optional(),
      limit: z.number().int().min(1).max(12).optional(),
    }),
  }),
  z.object({
    ...base,
    type: z.literal("cta"),
    data: z.object({ title: short, text: text.optional(), button: button.optional() }),
  }),
]);

export const pageSchema = z.object({
  id: z.string(),
  slug: z.string().regex(/^[a-z0-9-]{1,80}$/),
  title: short,
  published: z.boolean(),
  createdAt: z.string(),
  updatedAt: z.string(),
  seo: z.object({
    title: short,
    description: z.string().max(400),
    image: imageInput.optional(),
    noindex: z.boolean().optional(),
  }),
  sections: z.array(sectionSchema).max(60),
});

export const faqGroupsSchema = z.array(
  z.object({ title: short, items: z.array(z.object({ q: short, a: text })).max(50) }),
);

export const siteConfigSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  createdAt: z.string(),
  updatedAt: z.string(),
  published: z.boolean(),
  name: short,
  tagline: short,
  email: z.string().email(),
  phone: short,
  whatsapp: short,
  address: text,
  hours: z.array(short),
  social: z.array(z.object({ name: short, url: z.string().max(2048) })),
});
