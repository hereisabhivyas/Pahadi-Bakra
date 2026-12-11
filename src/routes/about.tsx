import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/pages/about";
import { pageHead } from "@/lib/seo";
import { SafeError } from "@/components/site/shared";
import { guidesQuery } from "@/api";
export const Route = createFileRoute("/about")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(guidesQuery);
  },
  head: () =>
    pageHead(
      "Our Team",
      "Experienced mountain guides, local expertise and small-team expeditions in the Himalaya.",
      "/about",
      "climbs",
    ),
  component: AboutPage,
  errorComponent: SafeError,
});
