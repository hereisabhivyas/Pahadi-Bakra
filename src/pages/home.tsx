import { Link } from "@tanstack/react-router";
import { useQuery, useSuspenseQuery } from "@tanstack/react-query";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowUpRight, ArrowRight, ArrowLeft, ArrowDown } from "lucide-react";
import { tripsQuery, guidesQuery, peaksQuery, valleysQuery } from "@/api";
import { copy } from "@/data/siteConfig";
import { Button } from "@/components/ui/button";
import type { Trip } from "@/types";
import {
  Photo,
  SectionHeading,
  TripCard,
  StatBar,
  GuideCard,
  FilterChips,
  Reveal,
  PageTransition,
  LineReveal,
  Parallax,
} from "@/components/site/shared";

const PeakMap = lazy(() => import("@/components/site/peak-map-maplibre"));

function PeakMapPreview({ trips, height }: { trips: Trip[]; height: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [failed, setFailed] = useState(false);
  const { data: peaks } = useQuery({ ...peaksQuery, enabled: inView });
  const { data: valleys } = useQuery({ ...valleysQuery, enabled: inView });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || inView) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [inView]);

  return (
    <div
      ref={containerRef}
      className="peakmap-stage home-map-stage"
      style={height > 0 ? { height: `${height}px` } : undefined}
    >
      {inView && peaks && valleys && !failed ? (
        <Suspense fallback={<div className="peakmap-loading">Loading Himalayan map…</div>}>
          <PeakMap
            peaks={peaks}
            valleys={valleys}
            trips={trips}
            view="2d"
            layer="satellite"
            popupOnly
            onSelect={() => undefined}
            onFailure={() => setFailed(true)}
          />
        </Suspense>
      ) : (
        <div className="peakmap-loading">
          {failed
            ? "The interactive map needs WebGL, which this browser does not support."
            : "Interactive Himalayan Peak Map loads as you scroll here…"}
        </div>
      )}
    </div>
  );
}

export function HomePage() {
  const { data: trips } = useSuspenseQuery(tripsQuery());
  const { data: guides } = useSuspenseQuery(guidesQuery);
  const [filter, setFilter] = useState("all");
  const tripCarousel = useRef<HTMLDivElement>(null);
  const [carouselHeight, setCarouselHeight] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);
  const displayedTrips = trips.filter((t) =>
    filter === "trek" ? t.type === "trek" : t.featured && (filter === "all" || t.type === filter),
  );
  useEffect(() => {
    setReduceMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  useEffect(() => {
    const carousel = tripCarousel.current;
    if (!carousel) return;
    const updateHeight = () => setCarouselHeight(carousel.getBoundingClientRect().height);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(carousel);
    return () => observer.disconnect();
  }, [displayedTrips.length]);
  const scrollTrips = (direction: -1 | 1) => {
    const carousel = tripCarousel.current;
    if (!carousel) return;
    carousel.scrollBy({
      left: direction * Math.max(280, carousel.clientWidth * 0.8),
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };
  return (
    <PageTransition>
      <section className="hero">
        <Parallax className="hero-parallax">
          <Photo image="hero" className="hero-image" eager />
        </Parallax>
        <div className="site-width hero-content">
          <div className="eyebrow">{copy.home.eyebrow}</div>
          <LineReveal lines={["Expeditions across", "the remote", "Indian Himalaya."]} />
          <p className="hero-subtitle">{copy.home.subtitle}</p>
          <div className="hero-actions">
            <Button asChild>
              <Link to="/custom-journeys">
                Custom Journeys <ArrowUpRight />
              </Link>
            </Button>
            <Button asChild variant="hero">
              <Link to="/treks">
                Explore Treks <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <a href="#our-approach" className="hero-scroll">
            Discover more <ArrowDown />
          </a>
        </div>
        <div className="hero-caption">The Indian Himalaya · A different perspective</div>
        <StatBar />
      </section>
      <section id="our-approach" className="section site-width">
        <Reveal>
          <SectionHeading
            eyebrow="Our approach"
            title={copy.home.introTitle}
            description={copy.home.intro}
          />
        </Reveal>
        <div className="category-grid">
          {copy.categories.map((category) => {
            const content = (
              <>
                <Photo image={category.image} />
                <div className="category-content">
                  <h3>
                    {category.title}
                    <ArrowUpRight />
                  </h3>
                  <p>{category.text}</p>
                </div>
              </>
            );
            return (
              <Reveal key={category.title}>
                {category.path === "/climbs" ? (
                  <Link to="/climbs" className="category-tile block">
                    {content}
                  </Link>
                ) : category.path === "/treks" ? (
                  <Link to="/treks" className="category-tile block">
                    {content}
                  </Link>
                ) : (
                  <Link to="/custom-journeys" className="category-tile block">
                    {content}
                  </Link>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>
      <section className="section lineup-section">
        <div className="site-width">
          <Reveal>
            <SectionHeading eyebrow="The expedition lineup" title={copy.home.lineupTitle}>
              <FilterChips
                value={filter}
                onChange={setFilter}
                options={[
                  { label: "All expeditions", value: "all" },
                  { label: "Climbs", value: "climb" },
                  { label: "Treks", value: "trek" },
                ]}
              />
            </SectionHeading>
          </Reveal>
          <div className="trip-carousel-controls">
            <button
              type="button"
              aria-label="Scroll to previous expeditions"
              onClick={() => scrollTrips(-1)}
            >
              <ArrowLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Scroll to next expeditions"
              onClick={() => scrollTrips(1)}
            >
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
          <div
            className="trip-carousel"
            ref={tripCarousel}
            role="region"
            aria-label={filter === "trek" ? "All treks" : "Featured expeditions"}
            aria-roledescription="carousel"
          >
            {displayedTrips.map((trip, index) => (
              <div
                className="trip-carousel-item"
                key={trip.id}
                role="group"
                aria-roledescription="slide"
                aria-label={`${index + 1} of ${displayedTrips.length}`}
              >
                <TripCard trip={trip} />
              </div>
            ))}
          </div>
          <PeakMapPreview trips={trips} height={carouselHeight} />
        </div>
        <div className="site-width">
          <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
            <Button
              asChild
              variant="outline"
              className="px-8 h-12 text-xs font-semibold uppercase tracking-[2px]"
            >
              <Link to={filter === "trek" ? "/treks" : "/climbs"}>
                View all {filter === "trek" ? "treks" : "climbs"} <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="section site-width">
        <Reveal className="team-section">
          <div>
            <div className="eyebrow text-primary">The people behind the journey</div>
            <h2>{copy.home.teamTitle}</h2>
            <p>{copy.home.teamIntro}</p>
            <Link to="/about" className="text-link mt-7">
              Meet the team <ArrowUpRight />
            </Link>
          </div>
          <div className="guide-grid">
            {guides.slice(0, 3).map((g) => (
              <GuideCard key={g.id} guide={g} />
            ))}
          </div>
        </Reveal>
      </section>
      <section className="custom-banner">
        <Photo image="custom" />
        <div className="site-width">
          <div className="eyebrow">Custom expeditions & journeys</div>
          <h2>{copy.home.customTitle}</h2>
          <Button asChild>
            <Link to="/custom-journeys">
              Tell Us More <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="section site-width">
        <Reveal className="field-feature">
          <div>
            <div className="eyebrow text-primary">Beyond expeditions</div>
            <h2>{copy.home.fieldTitle}</h2>
            <p>{copy.home.fieldIntro}</p>
            <div className="flex gap-7 mt-7">
              <Link to="/field-work/projects" className="text-link">
                Our projects <ArrowUpRight />
              </Link>
              <Link to="/field-work/collaborations" className="text-link">
                Collaborations <ArrowUpRight />
              </Link>
            </div>
          </div>
          <Link to="/field-work/chhattisgarh-climbing-initiative">
            <Photo image="field" />
            <div className="eyebrow text-primary mt-5">Built from our own ground</div>
            <h3 className="mt-2">
              Chhattisgarh Climbing Initiative <ArrowUpRight className="inline size-5 ml-2" />
            </h3>
          </Link>
        </Reveal>
      </section>
    </PageTransition>
  );
}
