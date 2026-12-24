import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { pageQuery, regionsQuery } from "@/api";
import { SkiHubPage } from "@/pages/support";
import { skiCopy } from "@/data/support";
import { SafeError, LoadingSkeleton } from "@/components/site/shared";
import { pageHead } from "@/lib/seo";

const level: Record<string, string> = {
  "duhangan-valley-ski-tour": "Strong intermediate off-piste skier",
  "Miyar Valley Ski Mountaineering": "Advanced skier with mountaineering experience",
  "Chandra Valley Ski Traverse": "Advanced",
  "Zanskar Winter Ski Touring": "Advanced, with winter camping experience",
};

export const Route = createFileRoute("/ski")({
  loader: ({ context }) =>
    Promise.all([
      context.queryClient.ensureQueryData(regionsQuery),
      context.queryClient.ensureQueryData(pageQuery("ski")),
    ]),
  head: () => pageHead(skiCopy.seoTitle, skiCopy.seoDescription, "/ski", "snow"),
  component: Page,
  errorComponent: SafeError,
  pendingComponent: LoadingSkeleton,
});

function Page() {
  const { data: regions } = useSuspenseQuery(regionsQuery);
  const rows = regions.flatMap((region) =>
    region.trips
      .filter((trip) => trip.type === "ski")
      .map((trip) => ({
        name: trip.name,
        region: region.shortName,
        regionSlug: region.slug,
        days: trip.days,
        price: trip.price,
        slug: trip.slug,
        level: level[trip.slug ?? trip.name] ?? "Advanced",
      })),
  );
  return <SkiHubPage rows={rows} />;
}
