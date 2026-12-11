import { createFileRoute, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { peaksQuery, tripQuery } from "@/api";
import { TripDetailPage } from "@/pages/trip-detail";
import { SafeError } from "@/components/site/shared";
import { pageHead } from "@/lib/seo";
export const Route = createFileRoute("/climbs/$slug")({
  loader: async ({ context, params }) => {
    const [trip] = await Promise.all([
      context.queryClient.ensureQueryData(tripQuery(params.slug)),
      context.queryClient.ensureQueryData(peaksQuery),
    ]);
    if (!trip || trip.type !== "climb") throw notFound();
    return { title: trip.name, description: trip.description, image: trip.image, trip };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData)
      return pageHead(
        "Expedition not found",
        "This expedition is unavailable.",
        "/climbs/" + params.slug,
        undefined,
        true,
      );
    return {
      ...pageHead(
        loaderData.title,
        loaderData.description,
        "/climbs/" + params.slug,
        loaderData.image,
      ),
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TouristTrip",
            name: loaderData.title,
            description: loaderData.description,
            touristType: "Mountain travellers",
            itinerary: loaderData.trip.itinerary?.map((d) => ({ "@type": "Place", name: d.title })),
          }),
        },
      ],
    };
  },
  component: Page,
  errorComponent: SafeError,
});
function Page() {
  const { slug } = Route.useParams();
  const { data: trip } = useSuspenseQuery(tripQuery(slug));
  if (!trip) return null;
  return <TripDetailPage trip={trip} />;
}
