import { createFileRoute } from "@tanstack/react-router";
import { faqsQuery } from "@/api";
import { FaqPage } from "@/pages/support";
import { SafeError } from "@/components/site/shared";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/faq")({
  loader: ({ context }) => context.queryClient.ensureQueryData(faqsQuery),
  head: () =>
    pageHead(
      "Frequently asked questions",
      "Booking, fitness, planning and safety questions answered by Pahadi Bakra.",
      "/faq",
      "climbs",
    ),
  component: FaqPage,
  errorComponent: SafeError,
});
