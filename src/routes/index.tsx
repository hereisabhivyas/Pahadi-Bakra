import { createFileRoute } from "@tanstack/react-router";
import { tripsQuery, guidesQuery } from "@/api";
import { HomePage } from "@/pages/home";
import { pageHead, organizationSchema } from "@/lib/seo";
import { copy } from "@/data/siteConfig";
import { SafeError, LoadingSkeleton } from "@/components/site/shared";
export const Route = createFileRoute("/")({
  head: () => ({
    ...pageHead("The House of Explorers", copy.home.subtitle, "/", "hero"),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(organizationSchema) }],
  }),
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
