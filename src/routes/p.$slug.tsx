import { createFileRoute, notFound } from "@tanstack/react-router";
import { pageQuery } from "@/api";
import { SectionPage } from "@/pages/support";
import { SafeError, LoadingSkeleton } from "@/components/site/shared";
import { pageHead } from "@/lib/seo";

/** Any page created in the admin app is served here, for example /p/summer-offers. */
export const Route = createFileRoute("/p/$slug")({
  loader: async ({ context, params }) => {
    const page = await context.queryClient.ensureQueryData(pageQuery(params.slug));
    if (!page) throw notFound();
    return page;
  },
  head: ({ loaderData, params }) =>
    loaderData
      ? pageHead(
          loaderData.seo.title,
          loaderData.seo.description,
          `/p/${params.slug}`,
          loaderData.seo.image,
          loaderData.seo.noindex,
        )
      : pageHead(
          "Page not found",
          "This page is unavailable.",
          `/p/${params.slug}`,
          undefined,
          true,
        ),
  component: Page,
  errorComponent: SafeError,
  pendingComponent: LoadingSkeleton,
});
function Page() {
  const { slug } = Route.useParams();
  return <SectionPage slug={slug} />;
}
