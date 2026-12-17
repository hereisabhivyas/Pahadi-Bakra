import { createFileRoute } from "@tanstack/react-router";
import { ThankYouPage } from "@/pages/support";
import { SafeError } from "@/components/site/shared";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/thank-you")({
  head: () => pageHead("Thank you", "Your message has been received.", "/thank-you", "hero", true),
  component: ThankYouPage,
  errorComponent: SafeError,
});
