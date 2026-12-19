import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  Compass,
  MapPin,
  Mountain,
  Route as RouteIcon,
  Snowflake,
  Sparkles,
} from "lucide-react";
import { regionsQuery, tripsQuery } from "@/api";
import { regionCounts, regionFit, regionsCopy } from "@/data/regions";
import { Button } from "@/components/ui/button";
import {
  CTA,
  DifficultyMeter,
  FilterChips,
  Hero,
  PageTransition,
  Photo,
  Reveal,
  SectionHeading,
} from "@/components/site/shared";
import type { Region, RegionTripRow, Trip, TripType } from "@/types";

const RegionMap = lazy(() => import("@/components/site/region-map"));

const rupees = (n?: number) => (n ? `₹${n.toLocaleString("en-IN")}` : "On request");
export const countText = (r: Region) => {
  const c = regionCounts(r);
  return `${c.trips} trips${c.ski ? ` and ${c.ski} ski` : ""}`;
};
const typeName: Record<TripType, string> = {
  climb: "Climbing expedition",
  trek: "Wilderness trek",
  ski: "Ski tour",
};
const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];
const kindLabel: Record<string, string> = {
  town: "Town",
  roadhead: "Roadhead",
  peak: "Peak",
  pass: "Pass",
  lake: "Lake",
  monastery: "Monastery",
  glacier: "Glacier",
  region: "Region",
};
const customiseMessage = (r: Region) => `I would like a custom trip in the ${r.name}. `;

/** Schematic fallback shown while the real map loads or when WebGL is missing. */
export function RegionPinMap({ regions, active }: { regions: Region[]; active?: string }) {
  const W = 620;
  const H = 400;
  const x = (lng: number) => ((lng - 75.4) / (79 - 75.4)) * (W - 120) + 60;
  const y = (lat: number) => H - 50 - ((lat - 31.9) / (34.1 - 31.9)) * (H - 100);
  return (
    <svg
      className="region-map"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Schematic map of the six regions"
    >
      <rect width={W} height={H} className="region-map-bg" />
      <path
        className="region-map-ridge"
        d="M30 330 C120 300 150 250 240 240 S380 170 450 150 S560 90 600 60"
      />
      {regions.map((r) => {
        const on = active === r.id;
        return (
          <Link key={r.id} to="/regions/$slug" params={{ slug: r.slug }} aria-label={r.name}>
            <g className={`region-pin ${on ? "is-active" : ""}`}>
              <circle cx={x(r.lng)} cy={y(r.lat)} r={on ? 11 : 8} />
              <circle cx={x(r.lng)} cy={y(r.lat)} r={on ? 18 : 14} className="halo" />
              <text x={x(r.lng) + 16} y={y(r.lat) + 4}>
                {r.shortName}
              </text>
            </g>
          </Link>
        );
      })}
    </svg>
  );
}

function MapBlock({
  markers,
  fallbackRegions,
  active,
  onSelect,
  className = "",
}: {
  markers: {
    id: string;
    label: string;
    sub?: string;
    kind: string;
    lat: number;
    lng: number;
    active?: boolean;
  }[];
  fallbackRegions: Region[];
  active?: string;
  onSelect?: (id: string) => void;
  className?: string;
}) {
  const [mounted, setMounted] = useState(false);
  const [failed, setFailed] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <div className={`rmap ${className}`}>
      {mounted && !failed ? (
        <Suspense fallback={<RegionPinMap regions={fallbackRegions} active={active} />}>
          <RegionMap markers={markers} onSelect={onSelect} onFailure={() => setFailed(true)} />
        </Suspense>
      ) : (
        <RegionPinMap regions={fallbackRegions} active={active} />
      )}
    </div>
  );
}

/** Interactive "which region fits you" picker. */
function FitPicker({ regions }: { regions: Region[] }) {
  const [picked, setPicked] = useState<number[]>([]);
  const toggle = (i: number) =>
    setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));
  const scores = regions.map((_, ri) => picked.filter((i) => regionFit[i]?.yes[ri]).length);
  const best = Math.max(0, ...scores);
  return (
    <div className="fit">
      <div className="fit-wants">
        <p className="fit-prompt">Tick everything you are after:</p>
        <div className="fit-chips" role="group" aria-label="What do you want from the trip?">
          {regionFit.map((row, i) => (
            <button
              key={row.want}
              type="button"
              aria-pressed={picked.includes(i)}
              className={picked.includes(i) ? "is-on" : ""}
              onClick={() => toggle(i)}
            >
              {picked.includes(i) && <Check aria-hidden="true" />}
              {row.want}
            </button>
          ))}
        </div>
        {picked.length > 0 && (
          <button type="button" className="fit-clear" onClick={() => setPicked([])}>
            Clear choices
          </button>
        )}
      </div>
      <div className="fit-results" aria-live="polite">
        {regions.map((r, ri) => {
          const s = scores[ri] ?? 0;
          const perfect = picked.length > 0 && s === picked.length;
          const top = picked.length > 0 && s === best && s > 0;
          return (
            <Link
              key={r.id}
              to="/regions/$slug"
              params={{ slug: r.slug }}
              className={`fit-card ${perfect ? "is-perfect" : top ? "is-top" : ""} ${picked.length && !top ? "is-dim" : ""}`}
            >
              <Photo image={r.image} />
              <span className="fit-card-body">
                <strong>{r.shortName}</strong>
                <em>{r.tagline}</em>
                {picked.length > 0 ? (
                  <span className="fit-score">
                    <span className="fit-bar">
                      <i style={{ width: `${(s / picked.length) * 100}%` }} />
                    </span>
                    {perfect ? "Matches everything" : `${s} of ${picked.length}`}
                  </span>
                ) : (
                  <span className="fit-score muted">Choose what you want above</span>
                )}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

function MonthCells({ r, labels = false }: { r: Region; labels?: boolean }) {
  return (
    <>
      {MONTHS.map((m, i) => {
        const n = i + 1;
        const cls = r.months.good.includes(n)
          ? "good"
          : r.months.possible.includes(n)
            ? "possible"
            : "closed";
        const ski = r.months.ski.includes(n);
        return (
          <span
            key={n}
            className={`season-cell ${cls} ${ski ? "ski" : ""}`}
            title={`${m}: ${cls}${ski ? ", ski" : ""}`}
          >
            {labels ? m : ""}
            {ski && <Snowflake aria-label="Ski season" />}
          </span>
        );
      })}
    </>
  );
}

function SeasonChart({ regions }: { regions: Region[] }) {
  return (
    <div className="season">
      <div className="season-legend">
        <span>
          <i className="good" /> Best window
        </span>
        <span>
          <i className="possible" /> Possible, conditions can be difficult
        </span>
        <span>
          <i className="ski-key" /> Ski season
        </span>
      </div>
      <div className="season-scroll">
        <div className="season-grid">
          <div className="season-head">Region</div>
          <div className="season-months">
            {[
              "Jan",
              "Feb",
              "Mar",
              "Apr",
              "May",
              "Jun",
              "Jul",
              "Aug",
              "Sep",
              "Oct",
              "Nov",
              "Dec",
            ].map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
          <div className="season-head notes-head">What to know</div>
          {regions.map((r) => (
            <div className="season-row" key={r.id}>
              <Link to="/regions/$slug" params={{ slug: r.slug }} className="season-name">
                {r.shortName}
              </Link>
              <div className="season-cells">
                <MonthCells r={r} />
              </div>
              <div className="season-note">{r.season.notes}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RegionsHubPage() {
  const { data: regions } = useSuspenseQuery(regionsQuery);
  const navigate = useNavigate();
  const total = regions.reduce((n, r) => n + r.trips.length, 0);
  const markers = useMemo(
    () =>
      regions.map((r) => ({
        id: r.slug,
        label: r.shortName,
        sub: countText(r),
        kind: "region",
        lat: r.lat,
        lng: r.lng,
      })),
    [regions],
  );
  return (
    <PageTransition>
      <Hero
        title={regionsCopy.heroTitle}
        description={regionsCopy.heroSub}
        image="hero"
        eyebrow="Regions"
      >
        <Button asChild>
          <Link to="/climbs">
            View all trips <ArrowUpRight />
          </Link>
        </Button>
        <Button asChild variant="outline" className="hero-outline">
          <Link to="/custom-journeys">Plan a custom trip</Link>
        </Button>
      </Hero>
      <section className="section site-width rg-intro">
        <Reveal>
          <div className="eyebrow text-primary">Why six</div>
          <p className="rg-lead">{regionsCopy.intro}</p>
        </Reveal>
        <Reveal className="rg-stats" delay={0.1}>
          <div>
            <strong>6</strong>
            <span>regions we know well</span>
          </div>
          <div>
            <strong>{total}</strong>
            <span>treks, climbs and ski tours</span>
          </div>
          <div>
            <strong>3</strong>
            <span>states and territories</span>
          </div>
        </Reveal>
      </section>
      <section className="section site-width pt-0">
        <SectionHeading eyebrow="On the map" title="Six valleys, one team." />
        <div className="rg-map-layout">
          <MapBlock
            className="is-large"
            markers={markers}
            fallbackRegions={regions}
            onSelect={(slug) => navigate({ to: "/regions/$slug", params: { slug } })}
          />
          <ul className="rg-map-list">
            {regions.map((r) => (
              <li key={r.id}>
                <Link to="/regions/$slug" params={{ slug: r.slug }}>
                  <Photo image={r.image} />
                  <span>
                    <strong>{r.shortName}</strong>
                    <em>{r.tagline}</em>
                    <small>{countText(r)}</small>
                  </span>
                  <ArrowUpRight />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section rg-tiles-section">
        <div className="site-width">
          <SectionHeading eyebrow="Choose a region" title="Where do you want to go?" />
          <Reveal className="rg-tiles">
            {regions.map((r) => (
              <Link key={r.id} to="/regions/$slug" params={{ slug: r.slug }} className="rg-tile">
                <Photo image={r.image} />
                <span className="rg-tile-text">
                  <small>{countText(r)}</small>
                  <strong>{r.shortName}</strong>
                  <em>{r.tagline}</em>
                  <ul>
                    {r.cardFacts.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <span className="rg-tile-link">
                    Explore {r.shortName} <ArrowUpRight />
                  </span>
                </span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>
      <section className="section site-width">
        <SectionHeading
          eyebrow="Which region fits you?"
          title="Tell us what you want."
          description="Tick what matters to you and we will show where it is possible."
        />
        <FitPicker regions={regions} />
      </section>
      <section className="section rg-season-section">
        <div className="site-width">
          <SectionHeading
            eyebrow="When we operate"
            title="Season by region."
            description="Each valley has its own weather. Plan around the bright bars."
          />
          <SeasonChart regions={regions} />
        </div>
      </section>
      <CTA title={regionsCopy.ctaTitle} text={regionsCopy.ctaText} button="Enquire now" />
    </PageTransition>
  );
}

function RegionTripCard({
  row,
  region,
  trip,
}: {
  row: RegionTripRow;
  region: Region;
  trip?: Trip;
}) {
  const image = trip?.image ?? region.image;
  const inner = (
    <>
      <div className="trip-card-image">
        <Photo image={image} />
        <span className="trip-region">{region.shortName}</span>
        {!trip && <span className="rt-soon">Page coming soon</span>}
      </div>
      <div className="trip-type">{typeName[row.type]}</div>
      <h3>{row.name}</h3>
      {row.note && <p className="trip-description">{row.note}</p>}
      {trip && !row.note && <p className="trip-description">{trip.description}</p>}
      <div className="trip-facts">
        <span>
          {row.days} days{trip ? ` · Ex. ${trip.startCity}` : ""}
        </span>
        <span className="rt-price">{rupees(row.price)}</span>
      </div>
      {trip ? (
        <DifficultyMeter technical={trip.technical} physical={trip.physical} />
      ) : (
        <span className="rt-enquire">
          Enquire for details <ArrowUpRight />
        </span>
      )}
    </>
  );
  if (!trip)
    return (
      <Link
        to="/contact"
        search={{ message: `I am interested in ${row.name} (${region.name}). ` }}
        className="trip-card is-pending"
      >
        {inner}
      </Link>
    );
  if (trip.type === "ski")
    return (
      <Link to="/ski/$slug" params={{ slug: trip.slug }} className="trip-card">
        {inner}
      </Link>
    );
  return trip.type === "climb" ? (
    <Link to="/climbs/$slug" params={{ slug: trip.slug }} className="trip-card">
      {inner}
    </Link>
  ) : (
    <Link to="/treks/$slug" params={{ slug: trip.slug }} className="trip-card">
      {inner}
    </Link>
  );
}

export function RegionPage({ region, all }: { region: Region; all: Region[] }) {
  const { data: trips } = useSuspenseQuery(tripsQuery());
  const [filter, setFilter] = useState("");
  const rows = region.trips.filter((t) => !filter || t.type === filter);
  const markers = region.mapPoints.map((p) => ({
    id: p.name,
    label: p.name,
    sub: kindLabel[p.kind],
    kind: p.kind,
    lat: p.lat,
    lng: p.lng,
  }));
  const facts = [
    { icon: RouteIcon, label: "Roadhead", value: region.roadhead },
    { icon: MapPin, label: "Nearest town", value: region.nearestTown },
    { icon: Mountain, label: "Altitude range", value: region.altitudeRange },
    { icon: CalendarDays, label: "Best months", value: region.bestMonths },
    { icon: Compass, label: "Trips", value: countText(region) },
  ];
  const sub = [
    ["Overview", "#overview"],
    ["Map", "#map"],
    ["Trips", "#trips"],
    ["Access", "#access"],
    ["Season", "#season"],
  ];
  return (
    <PageTransition>
      <Hero
        title={region.name}
        description={region.tagline}
        image={region.image}
        eyebrow="Region"
        breadcrumb={region.name}
      >
        <Button asChild>
          <a href="#trips">
            View trips <ArrowUpRight />
          </a>
        </Button>
        <Button asChild variant="outline" className="hero-outline">
          <Link to="/contact" search={{ message: customiseMessage(region) }}>
            Customise a trip here
          </Link>
        </Button>
      </Hero>
      {region.recce && <div className="region-recce">{region.recce}</div>}
      <nav className="rp-subnav" aria-label="On this page">
        <div className="site-width">
          {sub.map(([t, h]) => (
            <a key={t} href={h}>
              {t}
            </a>
          ))}
          <Link
            className="rp-subnav-cta"
            to="/contact"
            search={{ message: customiseMessage(region) }}
          >
            <Sparkles aria-hidden="true" /> Customise a trip in {region.shortName}
          </Link>
        </div>
      </nav>
      <div className="site-width">
        <dl className="rp-facts">
          {facts.map((f) => (
            <div key={f.label}>
              <f.icon aria-hidden="true" />
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <section className="section site-width rp-overview" id="overview">
        <Reveal>
          <div className="eyebrow text-primary">Overview</div>
          <h2 className="rp-h2">What to know about {region.shortName}.</h2>
          {region.overview.map((p, i) => (
            <p key={i} className={i === 0 ? "rp-first" : ""}>
              {p}
            </p>
          ))}
        </Reveal>
        <Reveal delay={0.1} className="rp-different">
          <div className="eyebrow">What makes it different</div>
          <ol>
            {region.different.map((d, i) => (
              <li key={d}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {d}
              </li>
            ))}
          </ol>
        </Reveal>
      </section>
      <section className="section site-width pt-0" id="map">
        <SectionHeading eyebrow="On the map" title={`${region.shortName}, place by place.`} />
        <div className="rp-map-layout">
          <MapBlock
            className="is-large"
            markers={markers}
            fallbackRegions={all}
            active={region.id}
          />
          <ul className="rp-points">
            {region.mapPoints.map((p) => (
              <li key={p.name}>
                <span className={`rmap-kind kind-${p.kind}`} aria-hidden="true" />
                <span>
                  <strong>{p.name}</strong>
                  <small>{kindLabel[p.kind]}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <p className="map-caption">
          Positions are approximate and will be confirmed from our guides’ GPS tracks.
        </p>
      </section>
      <section className="section rg-tiles-section" id="trips">
        <div className="site-width">
          <SectionHeading eyebrow="Trips in this region" title={`Go to ${region.shortName}.`}>
            <Link
              className="rp-customise"
              to="/contact"
              search={{ message: customiseMessage(region) }}
            >
              <Sparkles aria-hidden="true" /> Customise a trip in this valley <ArrowUpRight />
            </Link>
          </SectionHeading>
          <FilterChips
            options={[
              { label: "All", value: "" },
              { label: "Climb", value: "climb" },
              { label: "Trek", value: "trek" },
              { label: "Ski", value: "ski" },
            ]}
            value={filter}
            onChange={setFilter}
          />
          <div className="rp-trips">
            {rows.map((row) => (
              <RegionTripCard
                key={row.name}
                row={row}
                region={region}
                trip={row.slug ? trips.find((t) => t.slug === row.slug) : undefined}
              />
            ))}
          </div>
          <div className="rp-custom-band">
            <div>
              <strong>Have your own idea for {region.shortName}?</strong>
              <span>
                Different dates, a private team, a lighter or harder route: we will plan it with
                you.
              </span>
            </div>
            <Button asChild>
              <Link to="/contact" search={{ message: customiseMessage(region) }}>
                Customise a trip in this valley <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section site-width rp-logistics" id="access">
        <div className="rp-card">
          <RouteIcon aria-hidden="true" />
          <h3>Access and logistics</h3>
          <p>{region.access}</p>
        </div>
        <div className="rp-card">
          <Compass aria-hidden="true" />
          <h3>Good to know</h3>
          <p>{region.goodToKnow}</p>
          {region.accessNote && <p className="region-warning">{region.accessNote}</p>}
        </div>
      </section>
      <section className="section site-width pt-0" id="season">
        <SectionHeading eyebrow="When to go" title="Season in this region." />
        <div className="rp-season">
          <div className="season-cells big">
            <MonthCells r={region} labels />
          </div>
          <p>
            <strong>Good:</strong> {region.season.good}. <strong>Possible:</strong>{" "}
            {region.season.possible}. {region.season.notes}.
          </p>
        </div>
      </section>
      <CTA
        title={`Planning a trip to ${region.shortName}?`}
        text="Tell us your dates and experience and we will suggest a plan."
        button="Enquire now"
      />
    </PageTransition>
  );
}
