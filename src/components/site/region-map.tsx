import { useEffect, useRef } from "react";
import {
  LngLatBounds,
  Map as MapLibreMap,
  Marker,
  NavigationControl,
  setWorkerUrl,
} from "maplibre-gl";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";
import "maplibre-gl/dist/maplibre-gl.css";

export interface RegionMapMarker {
  id: string;
  label: string;
  sub?: string;
  kind: string;
  lat: number;
  lng: number;
  active?: boolean;
}
interface Props {
  markers: RegionMapMarker[];
  onSelect?: (id: string) => void;
  onFailure: () => void;
  maxZoom?: number;
}

// Bundlers cannot discover the worker on their own, so point MapLibre at it explicitly.
setWorkerUrl(workerUrl);

/**
 * Client-only terrain map used on the Regions page and on every region page.
 * Tile sources are key-less services suitable for launch traffic only if the licence allows it:
 * TODO before launch, move to a licensed provider (MapTiler, Stadia or Mapbox) and update the CSP.
 */
const style = {
  version: 8 as const,
  sources: {
    topo: {
      type: "raster" as const,
      tiles: [
        "https://a.tile.opentopomap.org/{z}/{x}/{y}.png",
        "https://b.tile.opentopomap.org/{z}/{x}/{y}.png",
        "https://c.tile.opentopomap.org/{z}/{x}/{y}.png",
      ],
      tileSize: 256,
      maxzoom: 17,
      attribution:
        'Map data © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, SRTM | Style © <a href="https://opentopomap.org">OpenTopoMap</a>',
    },
    hill: {
      type: "raster-dem" as const,
      tiles: ["https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png"],
      tileSize: 256,
      maxzoom: 12,
      encoding: "terrarium" as const,
    },
  },
  layers: [
    { id: "bg", type: "background" as const, paint: { "background-color": "#dfe6e8" } },
    { id: "topo", type: "raster" as const, source: "topo" },
    {
      id: "hillshade",
      type: "hillshade" as const,
      source: "hill",
      paint: { "hillshade-exaggeration": 0.4, "hillshade-shadow-color": "#12202e" },
    },
  ],
};

const reduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function marker(m: RegionMapMarker, onSelect?: (id: string) => void) {
  const el = document.createElement(onSelect ? "button" : "div");
  el.className = `rmap-marker kind-${m.kind}${m.active ? " is-active" : ""}`;
  if (el instanceof HTMLButtonElement) {
    el.type = "button";
    el.setAttribute("aria-label", `${m.label}${m.sub ? `, ${m.sub}` : ""}`);
    el.addEventListener("click", () => onSelect?.(m.id));
  }
  const label = document.createElement("span");
  label.className = "rmap-label";
  label.textContent = m.label;
  if (m.sub) {
    const small = document.createElement("small");
    small.textContent = m.sub;
    label.appendChild(small);
  }
  const dot = document.createElement("span");
  dot.className = "rmap-dot";
  dot.setAttribute("aria-hidden", "true");
  el.append(label, dot);
  return el;
}

export default function RegionMap({ markers, onSelect, onFailure, maxZoom = 9.5 }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const latest = useRef({ markers, onSelect, onFailure, maxZoom });
  latest.current = { markers, onSelect, onFailure, maxZoom };

  useEffect(() => {
    if (!container.current) return;
    let map: MapLibreMap;
    try {
      map = new MapLibreMap({
        container: container.current,
        style,
        center: [77, 33],
        zoom: 5,
        cooperativeGestures: true,
        attributionControl: { compact: true },
      });
    } catch {
      latest.current.onFailure();
      return;
    }
    map.addControl(new NavigationControl({ showCompass: false }), "top-left");
    const added: Marker[] = [];
    const draw = () => {
      const { markers: list, onSelect: select, maxZoom: mz } = latest.current;
      const bounds = new LngLatBounds();
      list.forEach((m) => {
        added.push(
          new Marker({ element: marker(m, select), anchor: "bottom" })
            .setLngLat([m.lng, m.lat])
            .addTo(map),
        );
        bounds.extend([m.lng, m.lat]);
      });
      if (list.length > 1)
        map.fitBounds(bounds, { padding: 70, maxZoom: mz, duration: reduced() ? 0 : 0 });
      else if (list[0]) map.jumpTo({ center: [list[0].lng, list[0].lat], zoom: 8 });
    };
    // Markers are placed immediately so the pins show even while tiles are still loading.
    draw();
    return () => {
      added.forEach((m) => m.remove());
      map.remove();
    };
  }, []);

  return (
    <div
      ref={container}
      className="rmap-canvas"
      role="application"
      aria-label="Map of the area. A list of the same places is shown beside it."
    />
  );
}
