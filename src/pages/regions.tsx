import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowUpRight, Check, Minus } from "lucide-react";
import { regionsQuery } from "@/api";
import { regionCounts, regionFit, regionsCopy } from "@/data/regions";
import { Button } from "@/components/ui/button";
import {
  CTA,
  FilterChips,
  Hero,
  PageTransition,
  Photo,
  Reveal,
  SectionHeading,
} from "@/components/site/shared";
import type { Region, RegionTripRow, TripType } from "@/types";

const rupees = (n?: number) => (n ? `₹${n.toLocaleString("en-IN")}` : "To be confirmed");
export const countText = (r: Region) => {
  const c = regionCounts(r);
  return `${c.trips} trips${c.ski ? ` and ${c.ski} ski` : ""}`;
};
const typeName: Record<TripType, string> = { climb: "Climb", trek: "Trek", ski: "Ski" };

/** Schematic map: pin positions are approximate and the outline is not to scale. */
export function RegionPinMap({
  regions,
  active,
  compact = false,
}: {
  regions: Region[];
  active?: string;
  compact?: boolean;
}) {
  const W = 620;
  const H = 400;
  const lngs = regions.map((r) => r.lng);
  const lats = regions.map((r) => r.lat);
  const minLng = 75.4;
  const maxLng = 79;
  const minLat = 31.9;
  const maxLat = 34.1;
  void lngs;
  void lats;
  const x = (lng: number) => ((lng - minLng) / (maxLng - minLng)) * (W - 120) + 60;
  const y = (lat: number) => H - 50 - ((lat - minLat) / (maxLat - minLat)) * (H - 100);
  return (
    <svg
      className={`region-map ${compact ? "is-compact" : ""}`}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label="Schematic map of the six regions"
    >
      <rect width={W} height={H} className="region-map-bg" />
      {[0.2, 0.4, 0.6, 0.8].map((f) => (
        <g key={f} className="region-map-grid">
          <line x1={W * f} y1={0} x2={W * f} y2={H} />
          <line x1={0} y1={H * f} x2={W} y2={H * f} />
        </g>
      ))}
      <path
        className="region-map-ridge"
        d="M30 330 C120 300 150 250 240 240 S380 170 450 150 S560 90 600 60"
      />
      {regions.map((r) => {
        const cx = x(r.lng);
        const cy = y(r.lat);
        const on = active === r.id;
        const left = r.lng > 78 || r.id === "bara-shigri";
        return (
          <Link key={r.id} to="/regions/$slug" params={{ slug: r.slug }} aria-label={r.name}>
            <g className={`region-pin ${on ? "is-active" : ""}`}>
              <circle cx={cx} cy={cy} r={on ? 11 : 8} />
              <circle cx={cx} cy={cy} r={on ? 18 : 14} className="halo" />
              {!compact && (
                <text x={cx + (left ? -16 : 16)} y={cy + 4} textAnchor={left ? "end" : "start"}>
                  {r.shortName}
                </text>
              )}
            </g>
          </Link>
        );
      })}
    </svg>
  );
}

export function RegionsHubPage() {
  const { data: regions } = useSuspenseQuery(regionsQuery);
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
      <section className="section site-width">
        <p className="region-intro">{regionsCopy.intro}</p>
        <div className="region-map-wrap">
          <RegionPinMap regions={regions} />
          <ul className="region-map-legend">
            {regions.map((r) => (
              <li key={r.id}>
                <Link to="/regions/$slug" params={{ slug: r.slug }}>
                  <strong>{r.shortName}</strong>
                  <span>{r.tagline}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section site-width pt-0">
        <SectionHeading eyebrow="Choose a region" title="Where do you want to go?" />
        <Reveal className="region-grid">
          {regions.map((r) => (
            <article className="region-card" key={r.id}>
              <Link to="/regions/$slug" params={{ slug: r.slug }} className="region-card-image">
                <Photo image={r.image} />
                <span className="trip-region">{countText(r)}</span>
              </Link>
              <h3>{r.shortName}</h3>
              <p className="region-card-tagline">{r.tagline}</p>
              <ul className="region-card-facts">
                {r.cardFacts.map((f) => (
                  <li key={f}>{f}</li>
                ))}
                <li>{r.cardSeason}</li>
              </ul>
              <Link className="text-link" to="/regions/$slug" params={{ slug: r.slug }}>
                Explore {r.shortName} <ArrowUpRight />
              </Link>
            </article>
          ))}
        </Reveal>
      </section>
      <section className="section site-width pt-0">
        <SectionHeading eyebrow="Which region fits you?" title="I want…" />
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">I want</th>
                {regions.map((r) => (
                  <th scope="col" key={r.id}>
                    {r.shortName}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {regionFit.map((row) => (
                <tr key={row.want}>
                  <th scope="row">{row.want}</th>
                  {row.yes.map((y, i) => (
                    <td key={i} className={y ? "yes" : "no"}>
                      {y ? <Check aria-label="Yes" /> : <Minus aria-label="No" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <section className="section site-width pt-0">
        <SectionHeading eyebrow="When we operate" title="Season by region." />
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Region</th>
                <th scope="col">Good</th>
                <th scope="col">Possible</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              {regions.map((r) => (
                <tr key={r.id}>
                  <th scope="row">{r.shortName}</th>
                  <td>{r.season.good}</td>
                  <td>{r.season.possible}</td>
                  <td>{r.season.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <CTA title={regionsCopy.ctaTitle} text={regionsCopy.ctaText} button="Enquire now" />
    </PageTransition>
  );
}

function TripRows({ rows }: { rows: RegionTripRow[] }) {
  return (
    <div className="table-scroll">
      <table className="data-table region-trips">
        <thead>
          <tr>
            <th scope="col">Trip</th>
            <th scope="col">Type</th>
            <th scope="col">Days</th>
            <th scope="col">Price</th>
            <th scope="col">
              <span className="sr-only">Link</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((t) => (
            <tr key={t.name}>
              <th scope="row">
                {t.name}
                {t.note && <small>{t.note}</small>}
              </th>
              <td>
                <span className={`type-chip type-${t.type}`}>{typeName[t.type]}</span>
              </td>
              <td>{t.days}</td>
              <td>{rupees(t.price)}</td>
              <td>
                {t.slug ? (
                  t.type === "ski" ? (
                    <Link className="text-link" to="/ski/$slug" params={{ slug: t.slug }}>
                      View trip <ArrowUpRight />
                    </Link>
                  ) : t.type === "climb" ? (
                    <Link className="text-link" to="/climbs/$slug" params={{ slug: t.slug }}>
                      View trip <ArrowUpRight />
                    </Link>
                  ) : (
                    <Link className="text-link" to="/treks/$slug" params={{ slug: t.slug }}>
                      View trip <ArrowUpRight />
                    </Link>
                  )
                ) : (
                  <span className="soon">Enquire for details</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function RegionPage({ region, all }: { region: Region; all: Region[] }) {
  const [filter, setFilter] = useState("");
  const rows = region.trips.filter((t) => !filter || t.type === filter);
  const facts = [
    { label: "Roadhead", value: region.roadhead },
    { label: "Nearest town", value: region.nearestTown },
    { label: "Altitude range", value: region.altitudeRange },
    { label: "Best months", value: region.bestMonths },
    { label: "Trips", value: countText(region) },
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
          <Link to="/contact">Enquire</Link>
        </Button>
      </Hero>
      {region.recce && <div className="region-recce">{region.recce}</div>}
      <div className="site-width">
        <dl className="region-facts">
          {facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <section className="section site-width region-overview">
        <div>
          <div className="eyebrow text-primary mb-3">Overview</div>
          {region.overview.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
        <div>
          <div className="eyebrow text-primary mb-3">What makes it different</div>
          <ul className="content-list">
            {region.different.map((d) => (
              <li key={d}>{d}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="section site-width pt-0">
        <RegionPinMap regions={all} active={region.id} />
        <p className="map-caption">
          Schematic map. Pin positions are approximate. An interactive terrain map is planned for
          this page.
        </p>
      </section>
      <section className="section site-width pt-0" id="trips">
        <SectionHeading eyebrow="Trips in this region" title={`Go to ${region.shortName}.`} />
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
        <TripRows rows={rows} />
      </section>
      <section className="section site-width pt-0 region-logistics">
        <div>
          <h3>Access and logistics</h3>
          <p>{region.access}</p>
          <p className="mt-4 text-sm">
            <strong>Season.</strong> Good: {region.season.good}. Possible: {region.season.possible}.{" "}
            {region.season.notes}.
          </p>
        </div>
        <div>
          <h3>Good to know</h3>
          <p>{region.goodToKnow}</p>
          {region.accessNote && <p className="region-warning">{region.accessNote}</p>}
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
