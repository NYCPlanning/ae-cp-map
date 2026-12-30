import type { MapViewState } from "@deck.gl/core";
import { INITIAL_VIEW_STATE } from "~/components/atlas.client";

const CSS_PIXELS_PER_INCH = 96;

// Letter Landscape
export const PAPER_WIDTH = 11 * CSS_PIXELS_PER_INCH;
export const PAPER_HEIGHT = 8.5 * CSS_PIXELS_PER_INCH;
export const PAPER_MARGIN = 0.3 * CSS_PIXELS_PER_INCH;
export const PAPER_SIDEBAR_WIDTH = 2.5 * CSS_PIXELS_PER_INCH;

/**
 * Gets the starting position of the print map. The main map's position wins.
 * Without one (a direct page load), show the default view.
 */
export function getPrintViewState({
  mainMapViewState,
}: {
  mainMapViewState: MapViewState | null;
}): MapViewState {
  if (mainMapViewState !== null) {
    // Copy only the position. The main map's view state can also hold an
    // unfinished transition, which would animate the print map.
    const { longitude, latitude, zoom, bearing, pitch } = mainMapViewState;
    return { longitude, latitude, zoom, bearing, pitch };
  }

  return INITIAL_VIEW_STATE;
}
