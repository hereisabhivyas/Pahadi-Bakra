import { createFileRoute } from "@tanstack/react-router";
import { regionsQuery } from "@/api";
import { RegionsHubPage } from "@/pages/regions";
import { regionsCopy } from "@/data/regions";
import { SafeError, LoadingSkeleton } from "@/components/site/shared";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/regions/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(regionsQuery),
  head: () => pageHead(regionsCopy.seoTitle, regionsCopy.seoDescription, "/regions", "hero"),
  component: RegionsHubPage,
  errorComponent: SafeError,
  pendingComponent: LoadingSkeleton,
});
