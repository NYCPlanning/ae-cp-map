import { FlyToInterpolator, WebMercatorViewport } from "@deck.gl/core";
import { INITIAL_VIEW_STATE } from "~/components/atlas.client";
import { getFeetPerPixel, getPrintViewState, getScaleBar } from "./print-map";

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
      }),
    ).toEqual(position);
  });

  it("falls back to the initial view state when there is no main map position", () => {
    expect(getPrintViewState({ mainMapViewState: null })).toEqual(
      INITIAL_VIEW_STATE,
    );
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
