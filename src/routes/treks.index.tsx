import { createFileRoute } from "@tanstack/react-router";
import { tripsQuery } from "@/api";
import { TripListPage, parseTripFilters } from "@/pages/trip-list";
import { pageHead } from "@/lib/seo";
import { copy } from "@/data/siteConfig";
import { SafeError, LoadingSkeleton } from "@/components/site/shared";
export const Route = createFileRoute("/treks/")({
  validateSearch: parseTripFilters,
  loaderDeps: ({ search }) => ({ region: search.region }),
  loader: async ({ context, deps }) => {
    await context.queryClient.ensureQueryData(tripsQuery({ type: "trek", region: deps.region }));
  },
  head: () => pageHead(copy.treks.title, copy.treks.intro, "/treks", "treks"),
  component: Page,
  errorComponent: SafeError,
  pendingComponent: LoadingSkeleton,
});
function Page() {
  const filters = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <TripListPage
      type="trek"
      filters={filters}
      onChange={(search) => {
        void navigate({ to: ".", search });
      }}
    />
  );
}
