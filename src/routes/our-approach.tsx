import { createFileRoute } from "@tanstack/react-router";
import { pageQuery } from "@/api";
import { ApproachPage } from "@/pages/support";
import { SafeError } from "@/components/site/shared";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/our-approach")({
  loader: async ({ context }) => context.queryClient.ensureQueryData(pageQuery("our-approach")),
  head: ({ loaderData }) =>
    pageHead(
      loaderData?.seo.title ?? "Our approach",
      loaderData?.seo.description ?? "How Pahadi Bakra plans trips and keeps people safe.",
      "/our-approach",
      loaderData?.seo.image ?? "field",
    ),
  component: ApproachPage,
  errorComponent: SafeError,
});
