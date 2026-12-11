import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/pages/legal";
import { legalPages } from "@/data/legal";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/payment-policy")({
  head: () =>
    pageHead(
      legalPages.payment.title,
      legalPages.payment.description,
      "/payment-policy",
      "hero",
      true,
    ),
  component: () => <LegalPage kind="payment" />,
});
