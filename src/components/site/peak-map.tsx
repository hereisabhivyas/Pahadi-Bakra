import "@/lib/cesium-env";
import * as Cesium from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  Clock3,
  Compass,
  Maximize2,
  Minus,
  Mountain,
  Plus,
  Route as RouteIcon,
} from "lucide-react";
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
const isDesktop = () => typeof window !== "undefined" && window.innerWidth >= 900;

const TERRARIUM_MAX_ZOOM = 12;
const HEIGHTMAP_SIZE = 65;

/**
 * Decodes AWS Open Data Terrarium elevation tiles into Cesium HeightmapTerrainData
 * so 3D Himalayan relief renders out-of-the-box without requiring a Cesium Ion token.
 */
function createTerrariumTerrainProvider(): Cesium.TerrainProvider {
  let canvas: HTMLCanvasElement | null = null;
  let ctx: CanvasRenderingContext2D | null = null;

  const getContext = () => {
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.width = 256;
      canvas.height = 256;
      ctx = canvas.getContext("2d", { willReadFrequently: true });
    }
    return ctx;
  };

  const provider = new Cesium.CustomHeightmapTerrainProvider({
    width: HEIGHTMAP_SIZE,
    height: HEIGHTMAP_SIZE,
    tilingScheme: new Cesium.WebMercatorTilingScheme(),
    credit: "Terrain © Mapzen, AWS Open Data",
    callback: (x: number, y: number, level: number) => {
      if (level > TERRARIUM_MAX_ZOOM) return undefined;
      const url = `https://s3.amazonaws.com/elevation-tiles-prod/terrarium/${level}/${x}/${y}.png`;
      return (async (): Promise<Float32Array> => {
        try {
          const res = await fetch(url, { mode: "cors" });
          if (!res.ok) {
            if (level === 0) return new Float32Array(HEIGHTMAP_SIZE * HEIGHTMAP_SIZE);
            throw new Error(`Terrain tile HTTP ${res.status}`);
          }
          const blob = await res.blob();
          const context = getContext();
          if (!context) {
            if (level === 0) return new Float32Array(HEIGHTMAP_SIZE * HEIGHTMAP_SIZE);
            throw new Error("2D canvas context unavailable");
          }

          const bitmap = await createImageBitmap(blob);
          context.clearRect(0, 0, 256, 256);
          context.drawImage(bitmap, 0, 0, 256, 256);
          bitmap.close();
          const pixels = context.getImageData(0, 0, 256, 256).data;

          const heights = new Float32Array(HEIGHTMAP_SIZE * HEIGHTMAP_SIZE);
          const maxIdx = HEIGHTMAP_SIZE - 1;
          for (let row = 0; row < HEIGHTMAP_SIZE; row++) {
            const py = Math.min(255, Math.round((row / maxIdx) * 255));
            for (let col = 0; col < HEIGHTMAP_SIZE; col++) {
              const px = Math.min(255, Math.round((col / maxIdx) * 255));
              const offset = (py * 256 + px) * 4;
              const r = pixels[offset] ?? 128;
              const g = pixels[offset + 1] ?? 0;
              const b = pixels[offset + 2] ?? 0;
              heights[row * HEIGHTMAP_SIZE + col] = r * 256 + g + b / 256 - 32768;
            }
          }
          return heights;
        } catch (err) {
          if (level === 0) return new Float32Array(HEIGHTMAP_SIZE * HEIGHTMAP_SIZE);
          throw err;
        }
      })();
    },
  });

  provider.getTileDataAvailable = (_x: number, _y: number, level: number) =>
    level >= 0 && level <= TERRARIUM_MAX_ZOOM;

  return provider;
}

function SummitEmblem({ kind }: { kind: Peak["kind"] }) {
  if (kind === "pass") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="peak-marker-svg">
        <path
          d="M3 17.5L8.5 9.5L12 13L15.5 9.5L21 17.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 17.5L12 14.5L14.5 17.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="peak-marker-svg">
      <path
        d="M3.5 18.5L10.2 6.2L14.4 13.4L16.7 10L20.5 18.5H3.5Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M8.3 10L10.2 11.4L12.1 9.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

interface PopupPlacement {
  left: number;
  top?: number;
  bottom?: number;
  width: number;
  origin: string;
}

function computePopupPlacement(
  pos: { x: number; y: number },
  stage: { width: number; height: number },
  panelOpen: boolean,
  cardHeight: number,
): PopupPlacement {
  const width = Math.min(316, Math.max(240, stage.width - 32));
  const markerHeight = 80;
  const margin = 14;
  const reservedRight = panelOpen && isDesktop() ? 424 : margin;
  const maxLeft = Math.max(margin, stage.width - reservedRight - width);
  const clampedLeft = Math.min(Math.max(pos.x - width / 2, margin), maxLeft);

  const fitsAbove = pos.y >= cardHeight + markerHeight + margin;
  const fitsBelow = !fitsAbove && stage.height - pos.y >= cardHeight + 12 + margin;

  if (fitsAbove) {
    return {
      left: clampedLeft,
      bottom: Math.max(margin, stage.height - (pos.y - markerHeight - 8)),
      width,
      origin: "bottom center",
    };
  }
  if (fitsBelow) {
    return {
      left: clampedLeft,
      top: Math.min(pos.y + 10, Math.max(margin, stage.height - cardHeight - margin)),
      width,
      origin: "top center",
    };
  }
  const canPlaceRight = pos.x + 36 + width <= stage.width - reservedRight;
  const sideLeft = canPlaceRight
    ? pos.x + 36
    : Math.max(margin, Math.min(pos.x - width - 36, maxLeft));
  const sideTop = Math.max(
    margin,
    Math.min(pos.y - cardHeight / 2, stage.height - cardHeight - margin),
  );
  return {
    left: sideLeft,
    top: sideTop,
    width,
    origin: canPlaceRight ? "center left" : "center right",
  };
}

interface HoverPopupProps {
  peak: Peak;
  valleyName: string;
  relatedTrips: Trip[];
  anchorRef: React.RefObject<HTMLDivElement | null>;
  initialPos: { x: number; y: number };
  stageRect: { width: number; height: number };
  panelOpen: boolean;
  showDossier: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onOpenDetails: (slug: string) => void;
}

function PeakHoverPopup({
  peak,
  valleyName,
  relatedTrips,
  anchorRef,
  initialPos,
  stageRect,
  panelOpen,
  showDossier,
  onMouseEnter,
  onMouseLeave,
  onOpenDetails,
}: HoverPopupProps) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [measuredHeight, setMeasuredHeight] = useState(340);
  const reduce = useReducedMotion();

  useEffect(() => {
    setPhotoIndex(0);
  }, [peak.slug]);

  useLayoutEffect(() => {
    const el = anchorRef.current;
    if (!el) return;
    const h = el.offsetHeight;
    if (h > 100 && Math.abs(h - measuredHeight) > 4) {
      setMeasuredHeight(h);
    }
  }, [anchorRef, peak.slug, photoIndex, measuredHeight]);

  const placement = computePopupPlacement(initialPos, stageRect, panelOpen, measuredHeight);
  const activePhotoKey = peak.photos[Math.min(photoIndex, peak.photos.length - 1)] ?? "hero";
  const activePhoto = imageFor(activePhotoKey);
  const leadTrip = relatedTrips[0];

  return (
    <div
      ref={anchorRef}
      className="peak-hover-anchor"
      data-lenis-prevent
      style={{
        left: `${placement.left}px`,
        top: placement.top !== undefined ? `${placement.top}px` : "auto",
        bottom: placement.bottom !== undefined ? `${placement.bottom}px` : "auto",
        width: `${placement.width}px`,
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocusCapture={onMouseEnter}
      onBlurCapture={onMouseLeave}
    >
      <motion.div
        role="dialog"
        aria-label={`${peak.name} preview`}
        className="peak-hover-card"
        style={{ transformOrigin: placement.origin }}
        initial={reduce ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.16, ease: "easeOut" }}
      >
        <div className="peak-hover-media">
          <img src={activePhoto.src} alt={activePhoto.alt} className="peak-hover-hero" />
          <div className="peak-hover-scrim" />
          <div className="peak-hover-badges">
            <span className="peak-hover-kind">
              <Mountain aria-hidden="true" />
              {peak.kind === "pass" ? "High Pass" : "Summit"} ·{" "}
              {peak.elevationM.toLocaleString("en-IN")} m
            </span>
            {peak.photos.length > 1 && (
              <span className="peak-hover-count">
                <Camera aria-hidden="true" />
                {photoIndex + 1}/{peak.photos.length}
              </span>
            )}
          </div>
        </div>

        {peak.photos.length > 1 && (
          <div className="peak-hover-thumbs" role="group" aria-label="Peak photos">
            {peak.photos.slice(0, 4).map((photoKey, idx) => {
              const thumb = imageFor(photoKey);
              return (
                <button
                  key={`${photoKey}-${idx}`}
                  type="button"
                  className={idx === photoIndex ? "is-active" : ""}
                  aria-label={`Preview photo ${idx + 1} of ${peak.photos.length}`}
                  onMouseEnter={() => setPhotoIndex(idx)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhotoIndex(idx);
                  }}
                >
                  <img src={thumb.src} alt="" />
                </button>
              );
            })}
          </div>
        )}

        <div className="peak-hover-body">
          <div className="peak-hover-eyebrow">
            {valleyName} · {peak.region}
          </div>
          <h4>{peak.name}</h4>
          <p>{peak.summary}</p>
          <div className="peak-hover-footer">
            {leadTrip ? (
              <span className="peak-hover-trip">
                <Clock3 aria-hidden="true" />
                {leadTrip.duration} days ·{" "}
                {relatedTrips.length > 1
                  ? `${relatedTrips.length} expeditions`
                  : leadTrip.type === "climb"
                    ? "Climb"
                    : "Trek"}
              </span>
            ) : (
              <span className="peak-hover-trip">
                <RouteIcon aria-hidden="true" />
                {peak.region}
              </span>
            )}
            {showDossier && (
              <button
                type="button"
                className="peak-hover-cta"
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenDetails(peak.slug);
                }}
              >
                Dossier <ArrowUpRight aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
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
  const creditRef = useRef<HTMLDivElement>(null);
  const compassIconRef = useRef<SVGSVGElement>(null);
  const altitudeLabelRef = useRef<HTMLSpanElement>(null);
  const popupAnchorRef = useRef<HTMLDivElement | null>(null);

  const viewerRef = useRef<Cesium.Viewer | null>(null);
  const terrain3DRef = useRef<Cesium.TerrainProvider | null>(null);
  const terrain2DRef = useRef<Cesium.EllipsoidTerrainProvider | null>(null);
  const topoLayerRef = useRef<Cesium.ImageryLayer | null>(null);
  const satLayerRef = useRef<Cesium.ImageryLayer | null>(null);
  const readyRef = useRef(false);

  const markerElementsRef = useRef(new Map<string, HTMLButtonElement>());
  const selectPeak = popupOnly ? () => undefined : onSelect;
  const latestRef = useRef({ view, layer, selected, peaks, onSelect: selectPeak });
  latestRef.current = { view, layer, selected, peaks, onSelect: selectPeak };

  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [hoverInitialPos, setHoverInitialPos] = useState<{ x: number; y: number } | null>(null);
  const [stageRect, setStageRect] = useState({ width: 1000, height: 640 });
  const stageRectRef = useRef(stageRect);
  stageRectRef.current = stageRect;

  const hoverTimerRef = useRef<number | null>(null);
  const hoveredSlugRef = useRef<string | null>(null);
  hoveredSlugRef.current = hoveredSlug;

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  const dismissHoverImmediate = useCallback(() => {
    clearHoverTimer();
    setHoveredSlug(null);
    setHoverInitialPos(null);
  }, [clearHoverTimer]);

  const scheduleHoverClose = useCallback(() => {
    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      setHoveredSlug(null);
      setHoverInitialPos(null);
    }, 200);
  }, [clearHoverTimer]);

  const openHover = useCallback(
    (slug: string, el: HTMLElement | null) => {
      if (latestRef.current.selected === slug) return;
      clearHoverTimer();
      if (stageRef.current) {
        setStageRect({
          width: stageRef.current.clientWidth,
          height: stageRef.current.clientHeight,
        });
      }
      if (el && stageRef.current) {
        const sRect = stageRef.current.getBoundingClientRect();
        const eRect = el.getBoundingClientRect();
        setHoverInitialPos({
          x: eRect.left - sRect.left + eRect.width / 2,
          y: eRect.bottom - sRect.top,
        });
      }
      setHoveredSlug(slug);
    },
    [clearHoverTimer],
  );

  const headingFor = (p: Peak) => Cesium.Math.toRadians(((Math.round(p.lng * 100) % 5) - 2) * 16);

  const computePeakCartesian = useCallback((viewer: Cesium.Viewer, peak: Peak) => {
    const scene = viewer.scene;
    const carto = Cesium.Cartographic.fromDegrees(peak.lng, peak.lat);
    if (scene.mode === Cesium.SceneMode.SCENE2D) {
      return Cesium.Cartesian3.fromDegrees(peak.lng, peak.lat, 0);
    }
    const sampled = scene.globe.getHeight(carto);
    const baseHeight = sampled !== undefined && Number.isFinite(sampled) ? sampled : 0;
    const visualHeight = Cesium.VerticalExaggeration.getHeight(
      baseHeight,
      scene.verticalExaggeration,
      scene.verticalExaggerationRelativeHeight,
    );
    return Cesium.Cartesian3.fromDegrees(peak.lng, peak.lat, visualHeight);
  }, []);

  const flyToPeaks = useCallback((list: Peak[], animate: boolean, openPanel = false) => {
    const viewer = viewerRef.current;
    if (!viewer || !readyRef.current || list.length === 0) return;

    const is3d = latestRef.current.view === "3d";
    const duration = animate && !reduced() ? 1.5 : 0;

    let minLng = Infinity;
    let maxLng = -Infinity;
    let minLat = Infinity;
    let maxLat = -Infinity;
    for (const p of list) {
      minLng = Math.min(minLng, p.lng);
      maxLng = Math.max(maxLng, p.lng);
      minLat = Math.min(minLat, p.lat);
      maxLat = Math.max(maxLat, p.lat);
    }

    const avgLat = (minLat + maxLat) / 2;
    const avgLng = (minLng + maxLng) / 2;
    const spanDeg = Math.max(maxLng - minLng, maxLat - minLat, 0.14);
    const radiusMeters = Math.max(spanDeg * 111_000 * 0.72, 16_000);
    const panelLngShift = openPanel && isDesktop() ? (radiusMeters / 111_000) * 0.34 : 0;
    const target = Cesium.Cartesian3.fromDegrees(avgLng + panelLngShift, avgLat, 4500);
    const sphere = new Cesium.BoundingSphere(target, radiusMeters);

    viewer.camera.flyToBoundingSphere(sphere, {
      duration,
      offset: is3d
        ? new Cesium.HeadingPitchRange(
            Cesium.Math.toRadians(12),
            Cesium.Math.toRadians(-34),
            radiusMeters * 2.15,
          )
        : new Cesium.HeadingPitchRange(0, Cesium.Math.toRadians(-90), radiusMeters * 2.35),
    });
  }, []);

  const flyToSelected = useCallback((animate: boolean) => {
    const viewer = viewerRef.current;
    const { selected: slug, peaks: list, view: currentView } = latestRef.current;
    const peak = list.find((p) => p.slug === slug);
    if (!viewer || !peak || !readyRef.current) return;

    const scene = viewer.scene;
    const is3d = currentView === "3d";
    const duration = animate && !reduced() ? 1.8 : 0;
    const range = is3d ? 13_500 : 18_000;
    const lngOffset = isDesktop() ? 0.032 : 0;
    const latOffset = is3d ? -0.014 : 0;

    const sampled = scene.globe.getHeight(Cesium.Cartographic.fromDegrees(peak.lng, peak.lat));
    const groundH = sampled !== undefined && Number.isFinite(sampled) ? sampled : peak.elevationM;
    const baseHeight = is3d ? Math.max(groundH, peak.elevationM * 0.85) : 0;
    const targetHeight = is3d
      ? Cesium.VerticalExaggeration.getHeight(
          baseHeight,
          scene.verticalExaggeration,
          scene.verticalExaggerationRelativeHeight,
        )
      : 0;

    const center = Cesium.Cartesian3.fromDegrees(
      peak.lng + lngOffset,
      peak.lat + latOffset,
      targetHeight,
    );

    viewer.camera.flyToBoundingSphere(new Cesium.BoundingSphere(center, 1800), {
      duration,
      offset: is3d
        ? new Cesium.HeadingPitchRange(headingFor(peak), Cesium.Math.toRadians(-23), range)
        : new Cesium.HeadingPitchRange(0, Cesium.Math.toRadians(-90), range),
    });
  }, []);

  // Initialize Cesium Viewer once on client mount.
  useEffect(() => {
    if (!canvasHostRef.current || !creditRef.current) return;

    let viewer: Cesium.Viewer;
    try {
      const topoProvider = new Cesium.UrlTemplateImageryProvider({
        url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
        subdomains: ["a", "b", "c"],
        maximumLevel: 17,
        credit: new Cesium.Credit(
          "Map data © OpenStreetMap contributors, SRTM | Style © OpenTopoMap (CC-BY-SA)",
        ),
      });

      const satProvider = new Cesium.UrlTemplateImageryProvider({
        url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        maximumLevel: 18,
        credit: new Cesium.Credit("Imagery © Esri, Maxar, Earthstar Geographics"),
      });

      const terrain2D = new Cesium.EllipsoidTerrainProvider();
      terrain2DRef.current = terrain2D;

      viewer = new Cesium.Viewer(canvasHostRef.current, {
        animation: false,
        timeline: false,
        baseLayerPicker: false,
        geocoder: false,
        homeButton: false,
        sceneModePicker: false,
        navigationHelpButton: false,
        fullscreenButton: false,
        infoBox: false,
        selectionIndicator: false,
        baseLayer: false,
        creditContainer: creditRef.current,
        sceneMode:
          latestRef.current.view === "2d" ? Cesium.SceneMode.SCENE2D : Cesium.SceneMode.SCENE3D,
        terrainProvider: terrain2D,
        msaaSamples: 4,
      });

      const topoLayer = viewer.imageryLayers.addImageryProvider(topoProvider);
      const satLayer = viewer.imageryLayers.addImageryProvider(satProvider);
      topoLayer.show = latestRef.current.layer === "topo";
      satLayer.show = latestRef.current.layer === "satellite";
      topoLayerRef.current = topoLayer;
      satLayerRef.current = satLayer;

      const scene = viewer.scene;
      scene.backgroundColor = Cesium.Color.fromCssColorString("#12202e");
      scene.globe.baseColor = Cesium.Color.fromCssColorString("#18293a");
      scene.globe.depthTestAgainstTerrain = false;
      scene.globe.enableLighting = latestRef.current.view === "3d";
      scene.verticalExaggeration = latestRef.current.view === "3d" ? 1.45 : 1.0;
      if (scene.skyAtmosphere) {
        scene.skyAtmosphere.show = true;
      }
      scene.fog.enabled = true;
      scene.fog.density = 0.00014;

      const controller = scene.screenSpaceCameraController;
      controller.minimumZoomDistance = 1500;
      controller.maximumZoomDistance = 3_500_000;
      controller.zoomFactor = 3.2;
      controller.inertiaZoom = 0.82;
      controller.inertiaSpin = 0.9;
      controller.inertiaTranslate = 0.9;
      controller.enableCollisionDetection = true;

      // Load 3D terrain (Cesium Ion if configured, otherwise free AWS Terrarium heightmaps).
      const ionToken = import.meta.env["VITE_CESIUM_ION_TOKEN"] as string | undefined;
      if (ionToken) {
        Cesium.Ion.defaultAccessToken = ionToken;
        Cesium.createWorldTerrainAsync()
          .then((worldTerrain) => {
            terrain3DRef.current = worldTerrain;
            if (!viewer.isDestroyed() && latestRef.current.view === "3d") {
              viewer.terrainProvider = worldTerrain;
            }
          })
          .catch(() => {
            const fallback = createTerrariumTerrainProvider();
            terrain3DRef.current = fallback;
            if (!viewer.isDestroyed() && latestRef.current.view === "3d") {
              viewer.terrainProvider = fallback;
            }
          });
      } else {
        const terrarium = createTerrariumTerrainProvider();
        terrain3DRef.current = terrarium;
        if (latestRef.current.view === "3d") {
          viewer.terrainProvider = terrarium;
        }
      }
    } catch {
      onFailure();
      return;
    }

    viewerRef.current = viewer;
    readyRef.current = true;

    const inputHandler = new Cesium.ScreenSpaceEventHandler(viewer.scene.canvas);
    inputHandler.setInputAction(() => {
      dismissHoverImmediate();
      latestRef.current.onSelect(undefined);
    }, Cesium.ScreenSpaceEventType.LEFT_CLICK);
    inputHandler.setInputAction(() => {
      dismissHoverImmediate();
    }, Cesium.ScreenSpaceEventType.LEFT_DOWN);
    inputHandler.setInputAction(() => {
      dismissHoverImmediate();
    }, Cesium.ScreenSpaceEventType.RIGHT_DOWN);
    inputHandler.setInputAction(() => {
      dismissHoverImmediate();
    }, Cesium.ScreenSpaceEventType.WHEEL);

    const scratchPoint = new Cesium.Cartesian2();
    const removePostRender = viewer.scene.postRender.addEventListener(() => {
      const host = stageRef.current;
      if (!host || viewer.isDestroyed()) return;

      const scene = viewer.scene;
      const width = scene.canvas.clientWidth;
      const height = scene.canvas.clientHeight;
      const is3d = scene.mode === Cesium.SceneMode.SCENE3D;
      const occluder = is3d
        ? new Cesium.EllipsoidalOccluder(Cesium.Ellipsoid.WGS84, scene.camera.positionWC)
        : null;

      const camHeight = scene.camera.positionCartographic?.height ?? 300_000;
      host.classList.toggle("peakmap-far", camHeight > 220_000);

      if (compassIconRef.current) {
        const deg = -Cesium.Math.toDegrees(scene.camera.heading);
        compassIconRef.current.style.transform = `rotate(${deg.toFixed(1)}deg)`;
      }
      if (altitudeLabelRef.current) {
        const km = camHeight / 1000;
        altitudeLabelRef.current.textContent =
          km >= 100
            ? `${Math.round(km).toLocaleString("en-IN")} km alt`
            : `${km.toFixed(1)} km alt`;
      }

      for (const peak of latestRef.current.peaks) {
        const el = markerElementsRef.current.get(peak.slug);
        if (!el) continue;

        const worldPos = computePeakCartesian(viewer, peak);
        if (occluder && !occluder.isPointVisible(worldPos)) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          continue;
        }

        const win = Cesium.SceneTransforms.worldToWindowCoordinates(scene, worldPos, scratchPoint);
        if (!win || win.x < -80 || win.x > width + 80 || win.y < -80 || win.y > height + 80) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          continue;
        }

        el.style.opacity = "1";
        el.style.pointerEvents = "auto";
        el.style.transform = `translate3d(${win.x.toFixed(1)}px, ${win.y.toFixed(1)}px, 0) translate(-50%, -100%)`;

        if (hoveredSlugRef.current === peak.slug && popupAnchorRef.current) {
          const anchor = popupAnchorRef.current;
          const placement = computePopupPlacement(
            { x: win.x, y: win.y },
            stageRectRef.current,
            Boolean(latestRef.current.selected),
            anchor.offsetHeight || 340,
          );
          anchor.style.left = `${placement.left}px`;
          anchor.style.top = placement.top !== undefined ? `${placement.top}px` : "auto";
          anchor.style.bottom = placement.bottom !== undefined ? `${placement.bottom}px` : "auto";
        }
      }
    });

    if (latestRef.current.selected) {
      flyToSelected(false);
    } else {
      flyToPeaks(latestRef.current.peaks, false);
    }

    const updateRect = () => {
      if (stageRef.current) {
        setStageRect({
          width: stageRef.current.clientWidth,
          height: stageRef.current.clientHeight,
        });
      }
    };
    updateRect();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(updateRect) : null;
    if (ro && stageRef.current) ro.observe(stageRef.current);

    return () => {
      clearHoverTimer();
      ro?.disconnect();
      removePostRender();
      inputHandler.destroy();
      readyRef.current = false;
      if (!viewer.isDestroyed()) {
        viewer.destroy();
      }
      viewerRef.current = null;
    };
  }, [
    clearHoverTimer,
    computePeakCartesian,
    dismissHoverImmediate,
    flyToPeaks,
    flyToSelected,
    onFailure,
  ]);

  // Switch Topo vs Satellite imagery.
  useEffect(() => {
    if (topoLayerRef.current) topoLayerRef.current.show = layer === "topo";
    if (satLayerRef.current) satLayerRef.current.show = layer === "satellite";
  }, [layer]);

  // Switch 2D Flat Map vs 3D Terrain.
  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || !readyRef.current || viewer.isDestroyed()) return;

    const scene = viewer.scene;
    const duration = reduced() ? 0 : 0.85;

    if (view === "3d") {
      if (terrain3DRef.current) {
        viewer.terrainProvider = terrain3DRef.current;
      }
      scene.verticalExaggeration = 1.45;
      scene.globe.enableLighting = true;
      if (scene.mode !== Cesium.SceneMode.SCENE3D) {
        const removeListener = scene.morphComplete.addEventListener(() => {
          removeListener();
          if (latestRef.current.selected) flyToSelected(true);
          else flyToPeaks(latestRef.current.peaks, true);
        });
        scene.morphTo3D(duration);
      }
    } else {
      if (terrain2DRef.current) {
        viewer.terrainProvider = terrain2DRef.current;
      }
      scene.verticalExaggeration = 1.0;
      scene.globe.enableLighting = false;
      if (scene.mode !== Cesium.SceneMode.SCENE2D) {
        const removeListener = scene.morphComplete.addEventListener(() => {
          removeListener();
          if (latestRef.current.selected) flyToSelected(true);
          else flyToPeaks(latestRef.current.peaks, true);
        });
        scene.morphTo2D(duration);
      }
    }
  }, [view, flyToPeaks, flyToSelected]);

  // Fly to selected peak when selection changes.
  useEffect(() => {
    if (selected) {
      dismissHoverImmediate();
      flyToSelected(true);
    }
  }, [selected, dismissHoverImmediate, flyToSelected]);

  // Forward wheel events that start over a peak marker to the Cesium canvas so zooming never stalls on a pin.
  const forwardWheelToCanvas = (e: React.WheelEvent<HTMLDivElement>) => {
    const canvas = viewerRef.current?.scene.canvas;
    if (!canvas) return;
    canvas.dispatchEvent(
      new WheelEvent("wheel", {
        deltaX: e.deltaX,
        deltaY: e.deltaY,
        deltaZ: e.deltaZ,
        deltaMode: e.deltaMode,
        clientX: e.clientX,
        clientY: e.clientY,
        ctrlKey: e.ctrlKey,
        shiftKey: e.shiftKey,
        altKey: e.altKey,
        metaKey: e.metaKey,
        bubbles: false,
        cancelable: true,
      }),
    );
  };

  // HUD control handlers
  const handleZoom = (factor: number) => {
    const viewer = viewerRef.current;
    if (!viewer || viewer.isDestroyed()) return;
    const height = viewer.camera.positionCartographic?.height ?? 100_000;
    const step = Math.max(height * factor, 1500);
    if (factor > 0) viewer.camera.zoomIn(step);
    else viewer.camera.zoomOut(Math.abs(step));
  };

  const handleResetNorth = () => {
    const viewer = viewerRef.current;
    if (!viewer || viewer.isDestroyed()) return;
    const pos = viewer.camera.positionWC;
    viewer.camera.flyTo({
      destination: pos,
      orientation: {
        heading: 0,
        pitch: view === "3d" ? Cesium.Math.toRadians(-34) : Cesium.Math.toRadians(-90),
        roll: 0,
      },
      duration: reduced() ? 0 : 0.7,
    });
  };

  const hoveredPeak = useMemo(
    () => (hoveredSlug ? peaks.find((p) => p.slug === hoveredSlug) : undefined),
    [hoveredSlug, peaks],
  );

  const hoveredValleyName = useMemo(() => {
    if (!hoveredPeak) return "";
    return valleys.find((v) => v.id === hoveredPeak.valleyId)?.name ?? hoveredPeak.region;
  }, [hoveredPeak, valleys]);

  const hoveredTrips = useMemo(() => {
    if (!hoveredPeak) return [];
    return hoveredPeak.tripSlugs
      .map((s) => trips.find((t) => t.slug === s))
      .filter((t): t is Trip => Boolean(t));
  }, [hoveredPeak, trips]);

  return (
    <div
      ref={stageRef}
      className="peakmap-cesium-root"
      data-lenis-prevent
      role="application"
      aria-label={`Interactive ${view === "2d" ? "flat" : "3D"} ${layer} map of Himalayan peaks${popupOnly ? "." : ". A list of the same peaks follows the map."}`}
    >
      <div ref={canvasHostRef} className="peakmap-canvas" />

      {/* Synced alpine peak markers */}
      <div
        className="peakmap-markers-layer"
        aria-label="Peaks on the map"
        onWheel={forwardWheelToCanvas}
      >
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
              onMouseEnter={(e) => openHover(peak.slug, e.currentTarget)}
              onMouseLeave={scheduleHoverClose}
              onFocus={(e) => openHover(peak.slug, e.currentTarget)}
              onBlur={scheduleHoverClose}
              onClick={(e) => {
                e.stopPropagation();
                if (popupOnly) {
                  openHover(peak.slug, e.currentTarget);
                  return;
                }
                dismissHoverImmediate();
                selectPeak(peak.slug);
              }}
            >
              <span className="peak-marker-label">
                <span className="peak-marker-name">{peak.name}</span>
                <small>{peak.elevationM.toLocaleString("en-IN")} m</small>
              </span>
              <span className="peak-marker-badge" aria-hidden="true">
                <SummitEmblem kind={peak.kind} />
              </span>
              <span className="peak-marker-stem" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      {/* Hover preview popup card */}
      <AnimatePresence>
        {hoveredPeak && hoverInitialPos && hoveredPeak.slug !== selected && (
          <PeakHoverPopup
            key={hoveredPeak.slug}
            peak={hoveredPeak}
            valleyName={hoveredValleyName}
            relatedTrips={hoveredTrips}
            anchorRef={popupAnchorRef}
            initialPos={hoverInitialPos}
            stageRect={stageRect}
            panelOpen={Boolean(selected)}
            showDossier={!popupOnly}
            onMouseEnter={clearHoverTimer}
            onMouseLeave={scheduleHoverClose}
            onOpenDetails={(slug) => {
              dismissHoverImmediate();
              selectPeak(slug);
            }}
          />
        )}
      </AnimatePresence>

      {/* Floating glass HUD controls */}
      <div className="peakmap-hud" role="toolbar" aria-label="Camera controls">
        <div className="peakmap-hud-group">
          <button
            type="button"
            className="peakmap-hud-btn"
            onClick={() => handleZoom(0.4)}
            aria-label="Zoom in"
            title="Zoom in"
          >
            <Plus aria-hidden="true" />
          </button>
          <button
            type="button"
            className="peakmap-hud-btn"
            onClick={() => handleZoom(-0.55)}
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
            onClick={handleResetNorth}
            aria-label="Reset compass north"
            title="Reset compass north"
          >
            <Compass ref={compassIconRef} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="peakmap-hud-btn"
            onClick={() => {
              selectPeak(undefined);
              flyToPeaks(peaks, true, false);
            }}
            aria-label="Frame all peaks"
            title="Frame all Himalayan peaks"
          >
            <Maximize2 aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Bottom-left telemetry & Cesium attribution */}
      <div className="peakmap-bottom-bar">
        <div className="peakmap-telemetry" aria-hidden="true">
          <span className="peakmap-telemetry-dot" />
          <span>{view === "3d" ? "Cesium 3D Relief" : "Cesium 2D Plan"}</span>
          <span>·</span>
          <span ref={altitudeLabelRef}>Himalaya</span>
        </div>
        <div ref={creditRef} className="peakmap-credits" />
      </div>
    </div>
  );
}
