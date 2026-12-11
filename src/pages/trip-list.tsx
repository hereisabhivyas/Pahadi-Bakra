import { Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowUpRight, Compass } from "lucide-react";
import { tripsQuery } from "@/api";
import { copy } from "@/data/siteConfig";
import type { TripType } from "@/types";
import { Hero, TripCard, FilterChips, EmptyState, PageTransition } from "@/components/site/shared";
export interface TripFilters {
  region?: string;
  duration?: string;
  difficulty?: string;
}
export function parseTripFilters(search: {
  region?: unknown;
  duration?: unknown;
  difficulty?: unknown;
}): TripFilters {
  const pick = (v: unknown) => (typeof v === "string" && v ? v.slice(0, 40) : undefined);
  const out: TripFilters = {};
  const r = pick(search.region),
    d = pick(search.duration),
    f = pick(search.difficulty);
  if (r) out.region = r;
  if (d) out.duration = d;
  if (f) out.difficulty = f;
  return out;
}
export function TripListPage({
  type,
  filters,
  onChange,
}: {
  type: TripType;
  filters: TripFilters;
  onChange: (filters: TripFilters) => void;
}) {
  const { data: trips } = useSuspenseQuery(tripsQuery({ type, region: filters.region }));
  const text = type === "climb" ? copy.climbs : copy.treks;
  const filtered = trips.filter(
    (t) =>
      (!filters.duration || (filters.duration === "short" ? t.duration <= 10 : t.duration > 10)) &&
      (!filters.difficulty || String(t.physical) === filters.difficulty),
  );
  return (
    <PageTransition>
      <Hero
        title={text.title}
        description={text.intro}
        image={type === "climb" ? "climbs" : "treks"}
        eyebrow={type === "climb" ? "Alpine climbing expeditions" : "Wilderness journeys"}
      />
      <section className="section site-width">
        <div className="list-filters">
          <FilterChips
            options={[
              { label: "All regions", value: "" },
              { label: "Himachal Pradesh", value: "Himachal Pradesh" },
              { label: "Ladakh", value: "Ladakh" },
              { label: "Kashmir", value: "Kashmir" },
            ]}
            value={filters.region ?? ""}
            onChange={(region) => onChange({ ...filters, region })}
          />
          <div className="filter-selects">
            <select
              aria-label="Filter by duration"
              value={filters.duration}
              onChange={(e) => onChange({ ...filters, duration: e.target.value })}
            >
              <option value="">Any duration</option>
              <option value="short">Up to 10 days</option>
              <option value="long">11 days or more</option>
            </select>
            <select
              aria-label="Filter by physical difficulty"
              value={filters.difficulty}
              onChange={(e) => onChange({ ...filters, difficulty: e.target.value })}
            >
              <option value="">Any difficulty</option>
              <option value="3">Physical · 3 / 5</option>
              <option value="4">Physical · 4 / 5</option>
              <option value="5">Physical · 5 / 5</option>
            </select>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-4 mb-7">
          <p className="text-xs text-muted-foreground">
            {filtered.length} {type === "climb" ? "climbing expeditions" : "wilderness treks"}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link className="text-link" to="/map">
              <Compass /> Explore 3D Peak Map
              <ArrowUpRight />
            </Link>
            <Link className="text-link" to="/custom-journeys">
              Customize the {type === "climb" ? "Climb" : "Trek"}
              <ArrowUpRight />
            </Link>
          </div>
        </div>
        {filtered.length ? (
          <div className="trip-grid">
            {filtered.map((trip) => (
              <TripCard trip={trip} key={trip.id} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </section>
    </PageTransition>
  );
}
