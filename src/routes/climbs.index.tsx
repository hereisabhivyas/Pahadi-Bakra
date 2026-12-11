import { createFileRoute } from "@tanstack/react-router";
import { tripsQuery } from "@/api";
import { TripListPage, parseTripFilters } from "@/pages/trip-list";
import { pageHead } from "@/lib/seo";
import { copy } from "@/data/siteConfig";
import { SafeError, LoadingSkeleton } from "@/components/site/shared";
export const Route = createFileRoute("/climbs/")({
  validateSearch: parseTripFilters,
  loaderDeps: ({ search }) => ({ region: search.region }),
  loader: async ({ context, deps }) => {
    await context.queryClient.ensureQueryData(tripsQuery({ type: "climb", region: deps.region }));
  },
  head: () => pageHead(copy.climbs.title, copy.climbs.intro, "/climbs", "climbs"),
  component: Page,
  errorComponent: SafeError,
  pendingComponent: LoadingSkeleton,
});
function Page() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <TripListPage
      type="climb"
      filters={filters}
      onChange={(search) => {
        void navigate({ to: ".", search });
      }}
    />
  );
}
