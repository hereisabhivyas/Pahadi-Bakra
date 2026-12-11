import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/field-work/government-collaboration")({
  beforeLoad: () => {
    throw redirect({ to: "/field-work/collaborations", statusCode: 301 });
  },
  head: () =>
    pageHead(
      "Collaborations",
      "Government collaborations and sponsors supporting community-led exploration.",
      "/field-work/collaborations",
      "field",
    ),
});
