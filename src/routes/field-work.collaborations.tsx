import { createFileRoute } from "@tanstack/react-router";
import { CollaborationsPage } from "@/pages/field-work";
import { pageHead } from "@/lib/seo";
import { SafeError } from "@/components/site/shared";
import { governmentQuery } from "@/api";

export const Route = createFileRoute("/field-work/collaborations")({
  loader: async ({ context }) => {
    await context.queryClient.ensureQueryData(governmentQuery);
  },
  head: () =>
    pageHead(
      "Collaborations",
      "Government collaborations and sponsors supporting community-led exploration and adventure development.",
      "/field-work/collaborations",
      "field",
    ),
  component: CollaborationsPage,
  errorComponent: SafeError,
});
