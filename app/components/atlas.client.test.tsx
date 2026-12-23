import type { DeckGLProps } from "@deck.gl/react";
import type { Layer } from "@deck.gl/core";
import { render, waitFor } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { Atlas, INITIAL_VIEW_STATE } from "./atlas.client";

const deck = vi.hoisted(() => ({ props: {} as unknown }));

vi.mock("@deck.gl/react", () => ({
  DeckGL: (props: unknown) => {
    deck.props = props;
    return null;
  },
}));

const renderAtlas = async (interactive?: boolean) => {
  deck.props = undefined;
  const Stub = createRoutesStub([
    {
      path: "/",
      // No boroughs, as on the print page
      loader: () => ({ managingAgencies: [] }),
      HydrateFallback: () => null,
      Component: () => (
        <Atlas
          viewState={INITIAL_VIEW_STATE}
          setViewState={vi.fn()}
          showCapitalProjects
          showCbbr
          showFacilities
          hoveredOverItem={null}
          setHoveredOverItem={vi.fn()}
          clearCombobox={vi.fn()}
          addressSearchSliderValue={undefined}
          interactive={interactive}
        />
      ),
    },
  ]);
  render(<Stub initialEntries={["/?boundaryType=cd"]} />);
  await waitFor(() => expect(deck.props).toBeDefined());

  const props = deck.props as DeckGLProps;
  const layers = (props.layers as (Layer | null | undefined)[]).filter(
    (layer): layer is Layer => !!layer,
  );
  const tooltip = props.getTooltip?.({
    object: { properties: { layerName: "facility", name: "Library" } },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  } as any);
  return { props, layers, tooltip };
};

describe("Atlas", () => {
  it("is interactive by default", async () => {
    const { props, layers, tooltip } = await renderAtlas();

    expect(props.controller).toBe(true);
    expect(layers.some((layer) => layer.props.pickable)).toBe(true);
    expect(tooltip).not.toBeNull();
  });

  it("turns off pan and zoom, picking and tooltips when not interactive", async () => {
    const { props, layers, tooltip } = await renderAtlas(false);

    expect(props.controller).toBe(false);
    expect(layers.length).toBeGreaterThan(0);
    expect(layers.some((layer) => layer.props.pickable)).toBe(false);
    expect(tooltip).toBeNull();
  });
});
