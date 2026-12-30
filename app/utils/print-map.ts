import { WebMercatorViewport } from "@deck.gl/core";
import type { MapViewState } from "@deck.gl/core";
import { INITIAL_VIEW_STATE, MIN_ZOOM } from "~/components/atlas.client";
import type { Bounds } from "./selected-geography";
import { formatDistance } from "./utils";

const CSS_PIXELS_PER_INCH = 96;

// Letter Landscape
export const PAPER_WIDTH = 11 * CSS_PIXELS_PER_INCH;
export const PAPER_HEIGHT = 8.5 * CSS_PIXELS_PER_INCH;
export const PAPER_MARGIN = 0.3 * CSS_PIXELS_PER_INCH;
export const PAPER_SIDEBAR_WIDTH = 2.5 * CSS_PIXELS_PER_INCH;
export const PRINT_MAP_WIDTH =
  PAPER_WIDTH - 2 * PAPER_MARGIN - PAPER_SIDEBAR_WIDTH;
export const PRINT_MAP_HEIGHT = PAPER_HEIGHT - 2 * PAPER_MARGIN;

/** Shrinks the paper until it fits, but never enlarges it */
export function getPaperScale({
  width,
  height,
}: {
  width: number;
  height: number;
}) {
  return Math.min(1, width / PAPER_WIDTH, height / PAPER_HEIGHT);
}

const FIT_PADDING = 32;
// Keeps some street context around a small radius or an address without one
const FIT_MAX_ZOOM = 16;

/**
 * Gets the starting position of the print map. The main map's position wins.
 * Without one (a direct page load), fit the selected geography, if any.
 */
export function getPrintViewState({
  mainMapViewState,
  selectedBounds,
}: {
  mainMapViewState: MapViewState | null;
  selectedBounds: Bounds | null;
}): MapViewState {
  if (mainMapViewState !== null) {
    // Copy only the position. The main map's view state can also hold an
    // unfinished transition, which would animate the print map.
    const { longitude, latitude, zoom, bearing, pitch } = mainMapViewState;
    return { longitude, latitude, zoom, bearing, pitch };
  }

  if (selectedBounds !== null) {
    const [west, south, east, north] = selectedBounds;
    const { longitude, latitude, zoom } = new WebMercatorViewport({
      width: PRINT_MAP_WIDTH,
      height: PRINT_MAP_HEIGHT,
    }).fitBounds(
      [
        [west, south],
        [east, north],
      ],
      { padding: FIT_PADDING, maxZoom: FIT_MAX_ZOOM },
    );
    return {
      ...INITIAL_VIEW_STATE,
      longitude,
      latitude,
      // Budget request clusters break below the minimum zoom
      zoom: Math.max(MIN_ZOOM, zoom),
    };
  }

  return INITIAL_VIEW_STATE;
}

const EARTH_CIRCUMFERENCE_METERS = 40075016.686;
const TILE_SIZE = 512;
const FEET_PER_METER = 3.28084;
const FEET_PER_MILE = 5280;

// In feet. Every value reads as a round number of feet or miles.
const SCALE_BAR_DISTANCES = [
  10,
  20,
  50,
  100,
  200,
  500,
  1000,
  2000,
  ...[0.5, 1, 2, 5, 10, 20, 50].map((miles) => miles * FEET_PER_MILE),
];

export function getFeetPerPixel({
  latitude,
  zoom,
}: Pick<MapViewState, "latitude" | "zoom">) {
  const metersPerPixel =
    (EARTH_CIRCUMFERENCE_METERS * Math.cos((latitude * Math.PI) / 180)) /
    (TILE_SIZE * 2 ** zoom);
  return metersPerPixel * FEET_PER_METER;
}

/** Gets the longest round distance that fits in `maxWidth` pixels. */
export function getScaleBar(
  viewState: Pick<MapViewState, "latitude" | "zoom">,
  maxWidth: number,
) {
  const feetPerPixel = getFeetPerPixel(viewState);
  const distance =
    SCALE_BAR_DISTANCES.filter((feet) => feet / feetPerPixel <= maxWidth).at(
      -1,
    ) ?? SCALE_BAR_DISTANCES[0];
  return { width: distance / feetPerPixel, label: formatDistance(distance) };
}
