import { FlyToInterpolator } from "@deck.gl/core";
import { INITIAL_VIEW_STATE } from "~/components/atlas.client";
import { getPrintViewState } from "./print-map";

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
