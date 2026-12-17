import { createFileRoute } from "@tanstack/react-router";
import { tripsQuery, guidesQuery } from "@/api";
import { HomePage } from "@/pages/home";
import { pageHead, organizationSchema } from "@/lib/seo";
import { imageFor } from "@/data/images";
import { copy } from "@/data/siteConfig";
import { SafeError, LoadingSkeleton } from "@/components/site/shared";

const heroImage = imageFor("hero");

export const Route = createFileRoute("/")({
  head: () => {
    const base = pageHead("The House of Explorers", copy.home.subtitle, "/", "hero");
    return {
      ...base,
      links: [
        ...base.links,
        {
          rel: "preload",
          as: "image",
          href: heroImage.src,
          imageSrcSet: heroImage.srcSet,
          imageSizes: heroImage.sizes ?? "100vw",
          fetchPriority: "high",
        },
      ],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(organizationSchema) }],
    };
  },
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(tripsQuery()),
      context.queryClient.ensureQueryData(guidesQuery),
    ]);
  },
  component: HomePage,
  errorComponent: SafeError,
  pendingComponent: LoadingSkeleton,
});
