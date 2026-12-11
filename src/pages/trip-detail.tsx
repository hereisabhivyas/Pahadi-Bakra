import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, MessageCircle, Check, Compass } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { peaksQuery } from "@/api";
import { Button } from "@/components/ui/button";
import { Hero, DifficultyMeter, Accordion, CTA, PageTransition } from "@/components/site/shared";
import { whatsappUrl } from "@/components/site-layout";
import { copy, cancellationRules } from "@/data/siteConfig";
import type { Trip } from "@/types";
const tabs = [
  { id: "overview", label: "Overview" },
  { id: "itinerary", label: "Detailed Itinerary" },
  { id: "details", label: "Details & Price" },
  { id: "equipment", label: "Equipment" },
  { id: "private-tour", label: "Private Tour" },
];
export function PriceCard({ trip }: { trip: Trip }) {
  const { data: peaks } = useQuery(peaksQuery);
  const matchedPeak = peaks?.find((p) => p.tripSlugs.includes(trip.slug));
  return (
    <aside className="price-card">
      <div className="eyebrow text-primary">Your mountain journey</div>
      <h3>{trip.price ? `₹${trip.price.toLocaleString("en-IN")}` : "On request"}</h3>
      <p>
        {trip.price ? "Per person · " : ""}
        {trip.duration} days / Ex. {trip.startCity}
      </p>
      <div className="mt-5 border-t border-stone pt-4 text-xs text-muted-foreground">
        {trip.price
          ? "Clear inclusions. Considered logistics."
          : "Contact our team for a tailored quotation."}
      </div>
      <Button asChild>
        <Link to="/contact" search={{ trip: trip.slug }}>
          Enquire About This {trip.type === "climb" ? "Climb" : "Trek"}
          <ArrowUpRight />
        </Link>
      </Button>
      <Button asChild variant="outline">
        <a
          href={whatsappUrl(`Hello Pahadi Bakra! I would like to enquire about ${trip.name}.`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle /> WhatsApp Us
        </a>
      </Button>
      <Link to="/custom-journeys" className="text-link">
        Make it a private tour <ArrowUpRight />
      </Link>
      {matchedPeak && (
        <Link to="/map" search={{ peak: matchedPeak.slug }} className="text-link mt-4">
          <Compass /> View {matchedPeak.name} on 3D Map <ArrowUpRight />
        </Link>
      )}
    </aside>
  );
}
export function TripDetailPage({ trip }: { trip: Trip }) {
  const [active, setActive] = useState("overview");
  const tabsRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const nodes = tabs
      .map((t) => document.getElementById(t.id))
      .filter((n): n is HTMLElement => Boolean(n));
    const tabsNav = tabsRef.current;
    const stickyOffset = tabsNav
      ? Number.parseFloat(window.getComputedStyle(tabsNav).top) + tabsNav.offsetHeight
      : 170;
    const observer = new IntersectionObserver(
      () => {
        const activationLine = stickyOffset + 8;
        const current = nodes.find((node) => {
          const rect = node.getBoundingClientRect();
          return rect.top <= activationLine && rect.bottom > activationLine;
        });
        const next = nodes.find((node) => node.getBoundingClientRect().top > activationLine);
        const section = current ?? next ?? nodes[nodes.length - 1];
        if (section) setActive(section.id);
      },
      { rootMargin: `-${stickyOffset}px 0px -70% 0px` },
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [trip.slug]);
  return (
    <PageTransition>
      <Hero
        title={trip.name}
        description={trip.description}
        image={trip.image}
        eyebrow={`${trip.region} · ${trip.type === "climb" ? "Climbing expedition" : "Wilderness trek"}`}
        breadcrumb={trip.name}
      />
      <div className="site-width">
        <div className="trip-detail-facts">
          {[
            { label: "Duration", value: `${trip.duration} days · Ex. ${trip.startCity}` },
            { label: "Best time", value: trip.bestTime ?? "Contact us for the season" },
            { label: "Elevation", value: trip.elevation },
            { label: "Location", value: trip.region },
          ].map((f) => (
            <div key={f.label}>
              <div className="fact-label">{f.label}</div>
              <div className="fact-value">{f.value}</div>
            </div>
          ))}
          <div>
            <div className="fact-label">Difficulty & fitness</div>
            <DifficultyMeter technical={trip.technical} physical={trip.physical} />
          </div>
        </div>
        <nav ref={tabsRef} className="detail-tabs" aria-label="Expedition sections">
          {tabs.map((t) => (
            <a
              href={`#${t.id}`}
              className={active === t.id ? "active" : ""}
              aria-current={active === t.id ? "location" : undefined}
              key={t.id}
            >
              {t.label}
            </a>
          ))}
        </nav>
        <div className="section detail-layout">
          <div>
            <section className="detail-section" id="overview">
              <div className="eyebrow text-primary mb-3">The objective</div>
              <h2>Overview</h2>
              <p>{trip.overview ?? trip.description}</p>
              <h3 className="mt-8 mb-4">What to expect</h3>
              <p>{copy.trip.expect}</p>
            </section>
            <section className="detail-section" id="itinerary">
              <h2>Detailed itinerary</h2>
              {trip.itinerary ? (
                <>
                  <p className="mb-6">{copy.trip.itineraryNote}</p>
                  {trip.itinerary.map((day) => (
                    <Accordion key={day.day} title={`Day ${day.day} · ${day.title}`}>
                      <span className="flex items-center gap-2">
                        <Check className="size-3 text-primary" />
                        {day.elevation}
                      </span>
                      {day.description && <p>{day.description}</p>}
                    </Accordion>
                  ))}
                </>
              ) : (
                <p>{copy.trip.missingItinerary}</p>
              )}
            </section>
            <section className="detail-section" id="details">
              <h2>Details & price</h2>
              {trip.includes && trip.excludes ? (
                <div className="two-columns">
                  <div>
                    <h3 className="mb-3">Price includes</h3>
                    <ul className="content-list">
                      {trip.includes.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-3">Price excludes</h3>
                    <ul className="content-list">
                      {trip.excludes.map((i) => (
                        <li key={i}>{i}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <p>Request the full expedition plan, inclusions and a quotation from our team.</p>
              )}
              {trip.gettingHere && (
                <>
                  <h3 className="mt-8 mb-4">Getting here</h3>
                  <p>{trip.gettingHere}</p>
                </>
              )}
              <h3 className="mt-8 mb-4">Expenses & tipping</h3>
              <p>{copy.trip.expenses}</p>
              {trip.price && (
                <>
                  <h3 className="mt-8 mb-5">Cancellation policy</h3>
                  {cancellationRules.map((r) => (
                    <div className="cancel-row" key={r.percent}>
                      <span>{r.label}</span>
                      <div className="cancel-track">
                        <i className={`cancel-${r.percent}`} />
                      </div>
                      <strong className="text-xs">{r.percent}%</strong>
                    </div>
                  ))}
                  <p className="mt-6">{copy.trip.cancellationNote}</p>
                </>
              )}
            </section>
            <section className="detail-section" id="equipment">
              <h2>Equipment checklist</h2>
              {trip.equipment ? (
                <div className="equipment-grid">
                  {trip.equipment.map((group) => (
                    <div className="equipment-group" key={group.name}>
                      <h3>{group.name}</h3>
                      {group.rentable && <span className="rental-tag">Can be rented</span>}
                      <ul className="content-list">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ) : (
                <p>
                  Contact our team for the equipment checklist for this journey, including rental
                  options.
                </p>
              )}
            </section>
            <section className="detail-section" id="private-tour">
              <h2>Customise this expedition</h2>
              <p>{copy.trip.custom}</p>
              <Button asChild variant="outline" className="mt-5">
                <Link to="/custom-journeys">
                  Plan a private journey <ArrowUpRight />
                </Link>
              </Button>
              <h3 className="mt-10 mb-4">Why {trip.type === "climb" ? "climb" : "trek"} with us</h3>
              <p>{copy.trip.why}</p>
            </section>
          </div>
          <PriceCard trip={trip} />
        </div>
      </div>
      <CTA title="A considered next step starts with a conversation." button="Talk to our team" />
      <div className="mobile-enquire">
        <span>{trip.price ? `₹${trip.price.toLocaleString("en-IN")}` : "Price on request"}</span>
        <Button asChild>
          <Link to="/contact" search={{ trip: trip.slug }}>
            Enquire <ArrowUpRight />
          </Link>
        </Button>
      </div>
    </PageTransition>
  );
}
