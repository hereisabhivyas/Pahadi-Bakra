import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Compass, Film, Mountain, Play, X } from "lucide-react";
import { peaksQuery, valleysQuery, tripsQuery } from "@/api";
import {
  DifficultyMeter,
  Photo,
  SectionHeading,
  PageTransition,
  Reveal,
} from "@/components/site/shared";
import type { MapLayer, MapView } from "@/components/site/peak-map-maplibre";
import type { Peak, PeakVideo, Trip } from "@/types";

// Loaded in the browser only: MapLibre needs WebGL and the DOM.
const PeakMap = lazy(() => import("@/components/site/peak-map-maplibre"));

export interface PeakMapState {
  peak?: string;
  view: MapView;
  layer: MapLayer;
}

const metres = (n: number) => `${n.toLocaleString("en-IN")} m`;

/** Click-to-load video: nothing from YouTube or Vimeo loads until the visitor presses play. */
function VideoTile({ video }: { video: PeakVideo }) {
  const [playing, setPlaying] = useState(false);
  const validId =
    video.provider === "youtube" ? /^[\w-]{6,20}$/.test(video.id) : /^\d{5,12}$/.test(video.id);
  if (!validId) return null;
  const src =
    video.provider === "youtube"
      ? `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`
      : `https://player.vimeo.com/video/${video.id}?autoplay=1&dnt=1`;
  if (playing)
    return (
      <div className="peakmap-video">
        <iframe
          src={src}
          title={video.title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          referrerPolicy="strict-origin-when-cross-origin"
          loading="lazy"
        />
      </div>
    );
  return (
    <button
      type="button"
      className="peakmap-video peakmap-video-facade"
      onClick={() => setPlaying(true)}
    >
      {video.provider === "youtube" && (
        <img src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`} alt="" loading="lazy" />
      )}
      <span className="peakmap-play" aria-hidden="true">
        <Play />
      </span>
      <span className="peakmap-video-title">{video.title}</span>
    </button>
  );
}

function Gallery({ keys }: { keys: string[] }) {
  const [index, setIndex] = useState(0);
  const current = keys[Math.min(index, keys.length - 1)] ?? "hero";
  return (
    <div className="peakmap-gallery">
      <Photo image={current} className="peakmap-gallery-main" />
      {keys.length > 1 && (
        <div className="peakmap-thumbs" role="group" aria-label="Choose a photo">
          {keys.map((k, i) => (
            <button
              key={k}
              type="button"
              aria-label={`Show photo ${i + 1} of ${keys.length}`}
              aria-pressed={i === index}
              className={i === index ? "is-active" : ""}
              onClick={() => setIndex(i)}
            >
              <Photo image={k} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function PeakPanel({
  peak,
  trips,
  valleyName,
  onClose,
}: {
  peak: Peak;
  trips: Trip[];
  valleyName: string;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const heading = useRef<HTMLHeadingElement>(null);
  const related = peak.tripSlugs
    .map((s) => trips.find((t) => t.slug === s))
    .filter((t): t is Trip => Boolean(t));
  useEffect(() => {
    heading.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [peak.slug, onClose]);
  return (
    <motion.aside
      key={peak.slug}
      className="peakmap-panel"
      aria-label={`${peak.name} details`}
      initial={reduce ? false : { opacity: 0, x: 32 }}
      animate={{ opacity: 1, x: 0 }}
      exit={reduce ? { opacity: 0 } : { opacity: 0, x: 32 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      <button
        type="button"
        className="peakmap-close"
        onClick={onClose}
        aria-label="Close peak details"
      >
        <X aria-hidden="true" />
      </button>
      <Gallery keys={peak.photos} />
      <div className="peakmap-panel-body">
        <div className="eyebrow text-primary">
          {valleyName} · {peak.region}
        </div>
        <h2 ref={heading} tabIndex={-1}>
          {peak.name}
        </h2>
        <p className="peakmap-elev">
          <Mountain aria-hidden="true" />
          {metres(peak.elevationM)} <span>{peak.kind === "pass" ? "High Pass" : "Summit"}</span>
        </p>
        <p>{peak.summary}</p>
        {related[0] && (
          <DifficultyMeter technical={related[0].technical} physical={related[0].physical} />
        )}
        {peak.coordsApproximate && (
          <p className="peakmap-note">
            Approximate location. Exact position to be confirmed from our guides’ GPS tracks.
          </p>
        )}
        <h3 className="peakmap-section-title">
          <Film aria-hidden="true" />
          Videos
        </h3>
        {peak.videos.length > 0 ? (
          peak.videos.map((v) => <VideoTile key={v.id} video={v} />)
        ) : (
          <div className="peakmap-video peakmap-video-empty">
            Field footage coming soon for {peak.name}.
          </div>
        )}
        {related.length > 0 && (
          <>
            <h3 className="peakmap-section-title">
              <Compass aria-hidden="true" />
              Expeditions on this peak
            </h3>
            <ul className="peakmap-trips">
              {related.map((t) => (
                <li key={t.slug}>
                  {t.type === "climb" ? (
                    <Link to="/climbs/$slug" params={{ slug: t.slug }}>
                      <span>
                        {t.name} · {t.duration} days
                      </span>
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  ) : (
                    <Link to="/treks/$slug" params={{ slug: t.slug }}>
                      <span>
                        {t.name} · {t.duration} days
                      </span>
                      <ArrowUpRight aria-hidden="true" />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <Link
              className="btn btn-primary peakmap-panel-cta"
              to="/contact"
              search={{ trip: related[0]?.slug }}
            >
              Enquire about this peak <ArrowUpRight aria-hidden="true" />
            </Link>
          </>
        )}
      </div>
    </motion.aside>
  );
}

export function PeakMapPage({
  state,
  onChange,
}: {
  state: PeakMapState;
  onChange: (next: Partial<PeakMapState>) => void;
}) {
  const { data: peaks } = useSuspenseQuery(peaksQuery);
  const { data: valleys } = useSuspenseQuery(valleysQuery);
  const { data: trips } = useSuspenseQuery(tripsQuery());
  const [mounted, setMounted] = useState(false);
  const [failed, setFailed] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => setMounted(true), []);
  const selected = peaks.find((p) => p.slug === state.peak);
  const sorted = useMemo(() => [...peaks].sort((a, b) => b.elevationM - a.elevationM), [peaks]);
  const choose = (slug?: string) => onChange({ peak: slug });
  const showOnMap = (slug: string) => {
    choose(slug);
    stage.current?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "center",
    });
  };
  return (
    <PageTransition>
      <section className="peakmap-head">
        <div className="site-width">
          <div className="eyebrow">Explore · Himalayan Peak Map</div>
          <h1>The peaks, valley by valley.</h1>
          <p>
            Hover over any summit to preview photos and route details, or select a peak to open its
            full dossier, videos, and expeditions on the satellite map.
          </p>
        </div>
      </section>
      <div className="peakmap-stage" ref={stage}>
        {mounted && !failed ? (
          <Suspense fallback={<div className="peakmap-loading">Loading Himalayan map…</div>}>
            <PeakMap
              peaks={peaks}
              valleys={valleys}
              trips={trips}
              view={state.view}
              layer={state.layer}
              selected={state.peak}
              onSelect={choose}
              onFailure={() => setFailed(true)}
            />
          </Suspense>
        ) : failed ? (
          <div className="peakmap-loading">
            The interactive map needs WebGL, which this browser does not support. Browse the peaks
            below instead.
          </div>
        ) : (
          <div className="peakmap-loading">Loading Himalayan map…</div>
        )}
        <AnimatePresence mode="wait">
          {selected && (
            <PeakPanel
              peak={selected}
              trips={trips}
              valleyName={valleys.find((v) => v.id === selected.valleyId)?.name ?? selected.region}
              onClose={() => choose(undefined)}
            />
          )}
        </AnimatePresence>
      </div>
      <section className="section site-width">
        <SectionHeading eyebrow="Same peaks, as a list" title="All peaks on the map." />
        <Reveal className="peakmap-list">
          {sorted.map((p) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => showOnMap(p.slug)}
              className={`peakmap-list-item${state.peak === p.slug ? " is-selected" : ""}`}
            >
              <Photo image={p.photos[0] ?? "hero"} />
              <span className="peakmap-list-text">
                <strong>{p.name}</strong>
                <span>
                  <Mountain aria-hidden="true" />
                  {metres(p.elevationM)} · {p.region}
                </span>
              </span>
              <ArrowUpRight className="peakmap-list-arrow" aria-hidden="true" />
            </button>
          ))}
        </Reveal>
      </section>
    </PageTransition>
  );
}
