import { createFileRoute } from "@tanstack/react-router";
import { pageQuery } from "@/api";
import { LegalPage } from "@/pages/legal";
import { legalPages } from "@/data/legal";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/privacy-policy")({
  loader: ({ context }) => context.queryClient.ensureQueryData(pageQuery("privacy-policy")),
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
