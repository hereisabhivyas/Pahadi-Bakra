import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/pages/legal";
import { legalPages } from "@/data/legal";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/privacy-policy")({
  head: () =>
    pageHead(
      legalPages.privacy.title,
      legalPages.privacy.description,
      "/privacy-policy",
      "hero",
      true,
    ),
  component: () => <LegalPage kind="privacy" />,
});
