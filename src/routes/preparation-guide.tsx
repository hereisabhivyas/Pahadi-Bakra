import { createFileRoute } from "@tanstack/react-router";
import { pageQuery } from "@/api";
import { PreparationPage } from "@/pages/support";
import { SafeError, LoadingSkeleton } from "@/components/site/shared";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/preparation-guide")({
  loader: ({ context }) => context.queryClient.ensureQueryData(pageQuery("preparation-guide")),
  head: () =>
    pageHead(
      "How to prepare for a Himalayan trek, climb or ski trip",
      "Fitness, altitude, gear, insurance and documents: what to do before your trip with Pahadi Bakra.",
      "/preparation-guide",
      "treks",
    ),
  component: PreparationPage,
  errorComponent: SafeError,
  pendingComponent: LoadingSkeleton,
});
