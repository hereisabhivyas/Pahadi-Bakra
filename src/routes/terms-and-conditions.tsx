import { createFileRoute } from "@tanstack/react-router";
import { pageQuery } from "@/api";
import { LegalPage } from "@/pages/legal";
import { legalPages } from "@/data/legal";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/terms-and-conditions")({
  loader: ({ context }) => context.queryClient.ensureQueryData(pageQuery("terms-and-conditions")),
  head: () =>
    pageHead(
      legalPages.terms.title,
      legalPages.terms.description,
      "/terms-and-conditions",
      "hero",
      true,
    ),
  component: () => <LegalPage kind="terms" />,
});
