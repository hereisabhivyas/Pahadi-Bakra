import { createFileRoute, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { regionsQuery, tripsQuery } from "@/api";
import { RegionPage } from "@/pages/regions";
import { SafeError, LoadingSkeleton } from "@/components/site/shared";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/regions/$slug")({
  loader: async ({ context, params }) => {
    const [all] = await Promise.all([
      context.queryClient.ensureQueryData(regionsQuery),
      context.queryClient.ensureQueryData(tripsQuery()),
    ]);
    const region = all.find((r) => r.slug === params.slug);
    if (!region) throw notFound();
    return { title: region.seoTitle, description: region.seoDescription, image: region.image };
  },
  head: ({ loaderData, params }) =>
    loaderData
      ? pageHead(
          loaderData.title,
          loaderData.description,
          "/regions/" + params.slug,
          loaderData.image,
        )
      : pageHead(
          "Region not found",
          "This region is unavailable.",
          "/regions/" + params.slug,
          undefined,
          true,
        ),
  component: Page,
  errorComponent: SafeError,
  pendingComponent: LoadingSkeleton,
});
function Page() {
  const { slug } = Route.useParams();
  const { data: all } = useSuspenseQuery(regionsQuery);
  const region = all.find((r) => r.slug === slug);
  if (!region) return null;
  return <RegionPage region={region} all={all} />;
}
