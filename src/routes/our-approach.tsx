import { createFileRoute } from "@tanstack/react-router";
import { ApproachPage } from "@/pages/support";
import { SafeError } from "@/components/site/shared";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/our-approach")({
  head: () =>
    pageHead(
      "Our approach to safety, guiding and responsible travel",
      "How Pahadi Bakra plans trips, chooses and trains guides, manages risk in the mountains and limits its impact on the places it works.",
      "/our-approach",
      "field",
    ),
  component: ApproachPage,
  errorComponent: SafeError,
});
