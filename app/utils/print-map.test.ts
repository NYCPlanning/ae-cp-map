import { FlyToInterpolator, WebMercatorViewport } from "@deck.gl/core";
import { INITIAL_VIEW_STATE, MIN_ZOOM } from "~/components/atlas.client";
import {
  PAPER_HEIGHT,
  PAPER_WIDTH,
  PRINT_MAP_HEIGHT,
  PRINT_MAP_WIDTH,
  getFeetPerPixel,
  getPaperScale,
  getPrintViewState,
  getScaleBar,
} from "./print-map";
import type { Bounds } from "./selected-geography";

describe("getPaperScale", () => {
  it("fits the paper to the tighter of the two sides", () => {
    expect(
      getPaperScale({ width: PAPER_WIDTH / 4, height: PAPER_HEIGHT / 2 }),
    ).toBe(0.25);
    expect(
      getPaperScale({ width: PAPER_WIDTH, height: PAPER_HEIGHT / 2 }),
    ).toBe(0.5);
  });

  it("never enlarges the paper", () => {
    expect(
      getPaperScale({ width: PAPER_WIDTH * 2, height: PAPER_HEIGHT * 2 }),
    ).toBe(1);
  });
});

describe("getPrintViewState", () => {
  const position = {
    longitude: -73.9,
    latitude: 40.8,
    zoom: 13.5,
    bearing: 30,
    pitch: 0,
  };

  it("copies the main map's position without its transition", () => {
    expect(
      getPrintViewState({
        mainMapViewState: {
          ...position,
          transitionDuration: 2000,
          transitionInterpolator: new FlyToInterpolator(),
        },
        selectedBounds: [-74, 40.6, -73.9, 40.7],
      }),
    ).toEqual(position);
  });

  it("falls back to the initial view state when nothing is selected", () => {
    expect(
      getPrintViewState({ mainMapViewState: null, selectedBounds: null }),
    ).toEqual(INITIAL_VIEW_STATE);
  });

  it("fits the selected geography on a direct load", () => {
    const [west, south, east, north]: Bounds = [-74.02, 40.7, -73.97, 40.73];
    const viewState = getPrintViewState({
      mainMapViewState: null,
      selectedBounds: [west, south, east, north],
    });
    const viewport = new WebMercatorViewport({
      width: PRINT_MAP_WIDTH,
      height: PRINT_MAP_HEIGHT,
      ...viewState,
    });
    const [left, bottom] = viewport.project([west, south]);
    const [right, top] = viewport.project([east, north]);

    expect(viewState.zoom).toBeGreaterThan(MIN_ZOOM);
    expect(left).toBeGreaterThanOrEqual(0);
    expect(top).toBeGreaterThanOrEqual(0);
    expect(right).toBeLessThanOrEqual(PRINT_MAP_WIDTH);
    expect(bottom).toBeLessThanOrEqual(PRINT_MAP_HEIGHT);
  });

  it("never zooms out past the minimum zoom", () => {
    const { zoom } = getPrintViewState({
      mainMapViewState: null,
      selectedBounds: [-75, 40, -73, 41.5],
    });
    expect(zoom).toBe(MIN_ZOOM);
  });

  it("stays zoomed out enough to give a single point context", () => {
    const viewState = getPrintViewState({
      mainMapViewState: null,
      selectedBounds: [-74, 40.7, -74, 40.7],
    });
    expect(viewState.zoom).toBe(16);
    expect(viewState.longitude).toBeCloseTo(-74);
    expect(viewState.latitude).toBeCloseTo(40.7);
  });
});

describe("getScaleBar", () => {
  it.each([
    [40.7, 10],
    [40.5, 12.3],
    [40.9, 16],
    [40.7, 20],
  ])(
    "matches the ground distance at latitude %d and zoom %d",
    (latitude, zoom) => {
      const maxWidth = 160;
      const viewport = new WebMercatorViewport({
        width: 800,
        height: 800,
        longitude: -74,
        latitude,
        zoom,
      });
      const { width } = getScaleBar({ latitude, zoom }, maxWidth);

      // Measure the same number of pixels across the center of the map
      const [west] = viewport.unproject([400 - width / 2, 400]);
      const [east] = viewport.unproject([400 + width / 2, 400]);
      const feetPerDegree =
        ((40075016.686 * Math.cos((latitude * Math.PI) / 180)) / 360) * 3.28084;
      const groundFeet = (east - west) * feetPerDegree;

      expect(width).toBeLessThanOrEqual(maxWidth);
      expect(
        groundFeet / (width * getFeetPerPixel({ latitude, zoom })),
      ).toBeCloseTo(1, 5);
    },
  );

  it.each([
    [10, "5 mi"],
    [13, "0.5 mi"],
    [16, "200 ft"],
    [20, "20 ft"],
  ])("labels a round distance at zoom %d", (zoom, label) => {
    expect(getScaleBar({ latitude: 40.7, zoom }, 160).label).toBe(label);
  });

  it("doubles in width when the map zooms in one level", () => {
    const wide = getScaleBar({ latitude: 40.7, zoom: 10 }, 160);
    const feet = 5 * 5280;
    expect(wide.width).toBeCloseTo(
      feet / getFeetPerPixel({ latitude: 40.7, zoom: 10 }),
    );
    expect(getFeetPerPixel({ latitude: 40.7, zoom: 10 })).toBeCloseTo(
      2 * getFeetPerPixel({ latitude: 40.7, zoom: 11 }),
    );
  });
});
