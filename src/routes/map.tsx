import { createFileRoute } from "@tanstack/react-router";
import { PeakMapPage } from "@/pages/peak-map";
import { pageHead } from "@/lib/seo";
import { SafeError } from "@/components/site/shared";
import { peaksQuery, tripsQuery, valleysQuery } from "@/api";
type Search = { peak?: string; view?: "2d" | "3d"; layer?: "topo" | "satellite" };
const text = (v: unknown) => (typeof v === "string" && /^[a-z0-9-]{1,60}$/.test(v) ? v : undefined);
export const Route = createFileRoute("/map")({
  validateSearch: (search: Record<string, unknown>): Search => ({
    peak: text(search["peak"]),
    view: search["view"] === "2d" || search["view"] === "3d" ? search["view"] : undefined,
    layer:
      search["layer"] === "topo" || search["layer"] === "satellite" ? search["layer"] : undefined,
  }),
  loader: async ({ context }) => {
    await Promise.all([
      context.queryClient.ensureQueryData(peaksQuery),
      context.queryClient.ensureQueryData(valleysQuery),
      context.queryClient.ensureQueryData(tripsQuery()),
    ]);
  },
  head: () =>
    pageHead(
      "Peak Map",
      "Explore the peaks of the Indian Himalaya on a satellite map with photos, videos and expeditions.",
      "/map",
      "field",
    ),
  component: MapRoute,
  errorComponent: SafeError,
});
function MapRoute() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <PeakMapPage
      state={{
        peak: search.peak,
        view: search.view ?? "2d",
        layer: search.layer ?? "satellite",
      }}
      onChange={(next) =>
        navigate({ search: (prev) => ({ ...prev, ...next }), replace: true, resetScroll: false })
      }
    />
  );
}
