import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AttributionControl, Map as MapLibreMap, setWorkerUrl } from "maplibre-gl";
import maplibreWorkerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";
import "maplibre-gl/dist/maplibre-gl.css";
import { Compass, Maximize2, Minus, Mountain, Plus } from "lucide-react";
import { imageFor } from "@/data/images";
import type { Peak, Trip, Valley } from "@/types";

export type MapView = "2d" | "3d";
export type MapLayer = "topo" | "satellite";

interface Props {
  peaks: Peak[];
  valleys: Valley[];
  trips: Trip[];
  view: MapView;
  layer: MapLayer;
  selected?: string;
  popupOnly?: boolean;
  onSelect: (slug?: string) => void;
  onFailure: () => void;
}

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const terrainTiles = "https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png";

setWorkerUrl(maplibreWorkerUrl);

function framePeaks(map: MapLibreMap, peaks: Peak[], animate: boolean, popupOnly: boolean) {
  if (!peaks.length) return;
  const bounds: [[number, number], [number, number]] = [
    [Math.min(...peaks.map((peak) => peak.lng)), Math.min(...peaks.map((peak) => peak.lat))],
    [Math.max(...peaks.map((peak) => peak.lng)), Math.max(...peaks.map((peak) => peak.lat))],
  ];
  map.fitBounds(bounds, {
    padding: { top: 48, right: popupOnly ? 48 : 96, bottom: 56, left: 48 },
    maxZoom: 6.2,
    duration: animate && !reduced() ? 900 : 0,
  });
}

export default function PeakMap({
  peaks,
  valleys,
  trips,
  view,
  layer,
  selected,
  popupOnly = false,
  onSelect,
  onFailure,
}: Props) {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const readyRef = useRef(false);
  const markerElementsRef = useRef(new Map<string, HTMLButtonElement>());
  const compassIconRef = useRef<SVGSVGElement>(null);
  const zoomLabelRef = useRef<HTMLSpanElement>(null);
  const latestRef = useRef({ view, layer, selected, peaks, onSelect, popupOnly });
  const onFailureRef = useRef(onFailure);
  latestRef.current = { view, layer, selected, peaks, onSelect, popupOnly };
  onFailureRef.current = onFailure;

  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [hoverPosition, setHoverPosition] = useState({ x: 16, y: 16 });
  const hoverTimerRef = useRef<number | null>(null);

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  const dismissHover = useCallback(() => {
    clearHoverTimer();
    setHoveredSlug(null);
  }, [clearHoverTimer]);

  const scheduleHoverClose = useCallback(() => {
    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => setHoveredSlug(null), 200);
  }, [clearHoverTimer]);

  const openHover = useCallback(
    (slug: string, element: HTMLElement | null) => {
      if (latestRef.current.selected === slug) return;
      clearHoverTimer();
      const stage = stageRef.current;
      if (stage && element) {
        const stageRect = stage.getBoundingClientRect();
        const markerRect = element.getBoundingClientRect();
        setHoverPosition({
          x: Math.min(Math.max(16, markerRect.left - stageRect.left), stage.clientWidth - 300),
          y: Math.min(markerRect.bottom - stageRect.top + 12, stage.clientHeight - 190),
        });
      }
      setHoveredSlug(slug);
    },
    [clearHoverTimer],
  );

  const updateMarkers = useCallback(() => {
    const map = mapRef.current;
    const host = stageRef.current;
    if (!map || !host || !readyRef.current) return;
    const width = map.getCanvas().clientWidth;
    const height = map.getCanvas().clientHeight;
    host.classList.toggle("peakmap-far", map.getZoom() < 5.2);
    if (compassIconRef.current) {
      compassIconRef.current.style.transform = `rotate(${-map.getBearing().toFixed(1)}deg)`;
    }
    if (zoomLabelRef.current) {
      zoomLabelRef.current.textContent = `Zoom ${map.getZoom().toFixed(1)}`;
    }
    for (const peak of latestRef.current.peaks) {
      const element = markerElementsRef.current.get(peak.slug);
      if (!element) continue;
      const point = map.project([peak.lng, peak.lat]);
      const visible =
        point.x >= -80 && point.x <= width + 80 && point.y >= -80 && point.y <= height + 80;
      element.style.opacity = visible ? "1" : "0";
      element.style.pointerEvents = visible ? "auto" : "none";
      element.style.transform = `translate3d(${point.x.toFixed(1)}px, ${point.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
    }
  }, []);

  useEffect(() => {
    if (!canvasHostRef.current) return;
    let map: MapLibreMap;
    try {
      map = new MapLibreMap({
        container: canvasHostRef.current,
        style: {
          version: 8,
          sources: {
            topo: {
              type: "raster",
              tiles: [
                "https://a.tile.opentopomap.org/{z}/{x}/{y}.png",
                "https://b.tile.opentopomap.org/{z}/{x}/{y}.png",
                "https://c.tile.opentopomap.org/{z}/{x}/{y}.png",
              ],
              tileSize: 256,
              maxzoom: 17,
              attribution:
                '<a href="https://opentopomap.org" target="_blank" rel="noopener">© OpenTopoMap</a> · <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>',
            },
            satellite: {
              type: "raster",
              tiles: [
                "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
              ],
              tileSize: 256,
              maxzoom: 18,
              attribution:
                '<a href="https://www.esri.com/" target="_blank" rel="noopener">Imagery © Esri</a> · Maxar, Earthstar Geographics',
            },
            terrain: {
              type: "raster-dem",
              tiles: [terrainTiles],
              tileSize: 256,
              maxzoom: 12,
              encoding: "terrarium",
              attribution:
                '<a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener">Elevation © AWS Terrain Tiles</a>',
            },
          },
          layers: [
            {
              id: "background",
              type: "background",
              paint: { "background-color": "#12202e" },
            },
            {
              id: "topo-layer",
              type: "raster",
              source: "topo",
              layout: {
                visibility: latestRef.current.layer === "topo" ? "visible" : "none",
              },
            },
            {
              id: "satellite-layer",
              type: "raster",
              source: "satellite",
              layout: {
                visibility: latestRef.current.layer === "satellite" ? "visible" : "none",
              },
            },
          ],
        },
        center: [78, 34],
        zoom: 4.5,
        minZoom: 3,
        maxZoom: 17,
        pitch: latestRef.current.view === "3d" ? 52 : 0,
        attributionControl: false,
        logoPosition: "bottom-right",
      });
    } catch (error) {
      console.error("Unable to initialize the Himalayan peak map.", error);
      onFailureRef.current();
      return;
    }

    mapRef.current = map;
    map.addControl(new AttributionControl({ compact: true }), "bottom-right");
    map.on("error", (event) => {
      console.error("Himalayan peak map resource failed to load.", event.error);
    });

    const handleLoad = () => {
      readyRef.current = true;
      if (latestRef.current.view === "3d") {
        map.setTerrain({ source: "terrain", exaggeration: 1.45 });
      }
      map.setLayoutProperty(
        "topo-layer",
        "visibility",
        latestRef.current.layer === "topo" ? "visible" : "none",
      );
      map.setLayoutProperty(
        "satellite-layer",
        "visibility",
        latestRef.current.layer === "satellite" ? "visible" : "none",
      );
      const activePeak = latestRef.current.peaks.find(
        (peak) => peak.slug === latestRef.current.selected,
      );
      if (activePeak) {
        map.flyTo({
          center: [activePeak.lng, activePeak.lat],
          zoom: 8,
          offset: !latestRef.current.popupOnly && window.innerWidth >= 900 ? [-190, 0] : [0, 0],
          duration: 0,
        });
      } else {
        framePeaks(map, latestRef.current.peaks, false, latestRef.current.popupOnly);
      }
      updateMarkers();
    };
    map.on("load", handleLoad);
    map.on("move", updateMarkers);
    map.on("resize", updateMarkers);
    map.on("click", dismissHover);

    return () => {
      clearHoverTimer();
      readyRef.current = false;
      map.remove();
      mapRef.current = null;
    };
  }, [clearHoverTimer, dismissHover, updateMarkers]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    map.setLayoutProperty("topo-layer", "visibility", layer === "topo" ? "visible" : "none");
    map.setLayoutProperty(
      "satellite-layer",
      "visibility",
      layer === "satellite" ? "visible" : "none",
    );
  }, [layer]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !readyRef.current) return;
    map.setTerrain(view === "3d" ? { source: "terrain", exaggeration: 1.45 } : null);
    map.easeTo({
      pitch: view === "3d" ? 52 : 0,
      duration: reduced() ? 0 : 650,
    });
  }, [view]);

  useEffect(() => {
    const map = mapRef.current;
    const peak = peaks.find((item) => item.slug === selected);
    if (!map || !readyRef.current || !peak) return;
    dismissHover();
    map.flyTo({
      center: [peak.lng, peak.lat],
      zoom: 8,
      offset: !popupOnly && window.innerWidth >= 900 ? [-190, 0] : [0, 0],
      duration: reduced() ? 0 : 900,
    });
  }, [dismissHover, peaks, popupOnly, selected]);

  const hoveredPeak = useMemo(
    () => peaks.find((peak) => peak.slug === hoveredSlug),
    [hoveredSlug, peaks],
  );
  const hoveredValley = hoveredPeak
    ? (valleys.find((valley) => valley.id === hoveredPeak.valleyId)?.name ?? hoveredPeak.region)
    : "";
  const relatedTrips =
    hoveredPeak?.tripSlugs
      .map((slug) => trips.find((trip) => trip.slug === slug))
      .filter((trip): trip is Trip => Boolean(trip)) ?? [];

  const handleZoom = (amount: number) => {
    const map = mapRef.current;
    if (map) map.zoomTo(map.getZoom() + amount, { duration: reduced() ? 0 : 250 });
  };

  const handleFramePeaks = () => {
    const map = mapRef.current;
    if (!map) return;
    onSelect(undefined);
    framePeaks(map, peaks, true, popupOnly);
  };

  const handleWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    const map = mapRef.current;
    const canvas = canvasHostRef.current;
    if (!map || !canvas) return;
    event.preventDefault();
    const rect = canvas.getBoundingClientRect();
    map.zoomTo(map.getZoom() - event.deltaY * 0.002, {
      around: map.unproject([event.clientX - rect.left, event.clientY - rect.top]),
      duration: 0,
    });
  };

  return (
    <div
      ref={stageRef}
      className="peakmap-root"
      data-lenis-prevent
      role="application"
      aria-label={`Interactive ${view === "2d" ? "flat" : "3D"} ${layer} map of Himalayan peaks${popupOnly ? "." : ". A list of the same peaks follows the map."}`}
    >
      <div ref={canvasHostRef} className="peakmap-canvas" />
      <div className="peakmap-markers-layer" aria-label="Peaks on the map" onWheel={handleWheel}>
        {peaks.map((peak) => {
          const isSelected = selected === peak.slug;
          const isHovered = hoveredSlug === peak.slug;
          return (
            <button
              key={peak.slug}
              ref={(node) => {
                if (node) markerElementsRef.current.set(peak.slug, node);
                else markerElementsRef.current.delete(peak.slug);
              }}
              type="button"
              className={`peak-marker${peak.kind === "pass" ? " is-pass" : ""}${isSelected ? " is-selected" : ""}${isHovered ? " is-hovered" : ""}`}
              aria-label={`${peak.name}, ${peak.elevationM.toLocaleString("en-IN")} metres. ${popupOnly ? "Preview peak details." : "Open details."}`}
              onMouseEnter={(event) => openHover(peak.slug, event.currentTarget)}
              onMouseLeave={scheduleHoverClose}
              onFocus={(event) => openHover(peak.slug, event.currentTarget)}
              onBlur={scheduleHoverClose}
              onClick={(event) => {
                event.stopPropagation();
                if (popupOnly) {
                  openHover(peak.slug, event.currentTarget);
                  return;
                }
                dismissHover();
                onSelect(peak.slug);
              }}
            >
              <span className="peak-marker-label">
                <span className="peak-marker-name">{peak.name}</span>
                <small>{peak.elevationM.toLocaleString("en-IN")} m</small>
              </span>
              <span className="peak-marker-badge" aria-hidden="true">
                <Mountain />
              </span>
              <span className="peak-marker-stem" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      {hoveredPeak && hoveredPeak.slug !== selected && (
        <div
          className="peakmap-hover-card"
          role="dialog"
          aria-label={`${hoveredPeak.name} preview`}
          style={{ left: `${hoverPosition.x}px`, top: `${hoverPosition.y}px` }}
          onMouseEnter={clearHoverTimer}
          onMouseLeave={scheduleHoverClose}
        >
          <img
            src={imageFor(hoveredPeak.photos[0] ?? "hero").src}
            alt={imageFor(hoveredPeak.photos[0] ?? "hero").alt}
          />
          <span className="eyebrow">
            {hoveredValley} · {hoveredPeak.region}
          </span>
          <strong>{hoveredPeak.name}</strong>
          <span>
            {hoveredPeak.elevationM.toLocaleString("en-IN")} m · {relatedTrips.length} expeditions
          </span>
          <p>{hoveredPeak.summary}</p>
          {!popupOnly && (
            <button type="button" onClick={() => onSelect(hoveredPeak.slug)}>
              Open peak details
            </button>
          )}
        </div>
      )}

      <div className="peakmap-hud" role="toolbar" aria-label="Map controls">
        <div className="peakmap-hud-group">
          <button
            type="button"
            className="peakmap-hud-btn"
            onClick={() => handleZoom(1)}
            aria-label="Zoom in"
            title="Zoom in"
          >
            <Plus aria-hidden="true" />
          </button>
          <button
            type="button"
            className="peakmap-hud-btn"
            onClick={() => handleZoom(-1)}
            aria-label="Zoom out"
            title="Zoom out"
          >
            <Minus aria-hidden="true" />
          </button>
        </div>
        <div className="peakmap-hud-group">
          <button
            type="button"
            className="peakmap-hud-btn"
            onClick={() =>
              mapRef.current?.easeTo({
                bearing: 0,
                pitch: view === "3d" ? 52 : 0,
                duration: reduced() ? 0 : 500,
              })
            }
            aria-label="Reset compass north"
            title="Reset compass north"
          >
            <Compass ref={compassIconRef} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="peakmap-hud-btn"
            onClick={handleFramePeaks}
            aria-label="Frame all peaks"
            title="Frame all Himalayan peaks"
          >
            <Maximize2 aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="peakmap-bottom-bar">
        <div className="peakmap-telemetry" aria-hidden="true">
          <span className="peakmap-telemetry-dot" />
          <span>{view === "3d" ? "MapLibre 3D Relief" : "MapLibre 2D Map"}</span>
          <span>·</span>
          <span ref={zoomLabelRef}>Himalaya</span>
        </div>
      </div>
    </div>
  );
}
