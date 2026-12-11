import { createFileRoute } from "@tanstack/react-router";
import { CustomPage } from "@/pages/custom";
import { pageHead } from "@/lib/seo";
import { SafeError } from "@/components/site/shared";
export const Route = createFileRoute("/custom-journeys")({
  head: () =>
    pageHead(
      "Custom Expeditions & Journeys",
      "Private climbs, treks, courses and tailored logistics built around your team.",
      "/custom-journeys",
      "customBanner",
    ),
  component: CustomPage,
  errorComponent: SafeError,
});
