import { StreetscapeProvider } from "@nycplanning/streetscape";
import { act, render, screen } from "@testing-library/react";
import { Outlet, createRoutesStub } from "react-router";
import { INITIAL_VIEW_STATE } from "~/components/atlas.client";
import type { Atlas } from "~/components/atlas.client";
import type { RootContextType } from "~/root";
import type { Bounds } from "~/utils/selected-geography";
import PrintMap from "./PrintMap";

type AtlasProps = Parameters<typeof Atlas>[0];
const atlas = vi.hoisted(() => ({ props: {} as unknown }));

vi.mock("~/components/atlas.client", async (importOriginal) => ({
  ...(await importOriginal<typeof import("~/components/atlas.client")>()),
  Atlas: (props: unknown) => {
    atlas.props = props;
    return null;
  },
}));

const mainMapViewState = {
  longitude: -73.9,
  latitude: 40.8,
  zoom: 13,
  bearing: 20,
  pitch: 0,
};

const renderPrintMap = async ({
  search = "",
  hasMapPosition = true,
  selectedBounds = null,
}: {
  search?: string;
  hasMapPosition?: boolean;
  selectedBounds?: Bounds | null;
} = {}) => {
  const setViewState = vi.fn();
  const context: RootContextType = {
    viewState: hasMapPosition ? mainMapViewState : INITIAL_VIEW_STATE,
    hasMapPosition,
    setViewState,
    clearCombobox: vi.fn(),
    addressSearchSliderValue: undefined,
    clearRadiusFilter: vi.fn(),
  };
  const Stub = createRoutesStub([
    {
      path: "/",
      Component: () => <Outlet context={context} />,
      HydrateFallback: () => null,
      children: [
        {
          path: "print",
          Component: PrintMap,
          loader: () => ({ managingAgencies: [], selectedBounds }),
        },
      ],
    },
  ]);

  render(
    <StreetscapeProvider>
      <Stub initialEntries={[`/print${search}`]} />
    </StreetscapeProvider>,
  );
  await screen.findByRole("heading", { level: 1 });
  return { atlasProps: atlas.props as AtlasProps, setViewState };
};

describe("PrintMap", () => {
  beforeEach(() => {
    // jsdom has no layout, so it has no ResizeObserver either
    vi.stubGlobal(
      "ResizeObserver",
      class {
        observe = vi.fn();
        disconnect = vi.fn();
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("renders the print page", async () => {
    await renderPrintMap();

    expect(
      screen.getByRole("heading", { level: 1, name: "Capital Planning Data" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("region", { name: "Print preview", hidden: true }),
    ).toBeInTheDocument();
  });

  it("shows the layers from the URL on a map that is not interactive", async () => {
    const { atlasProps } = await renderPrintMap({
      search: "?layers=cbbr,facilities",
    });

    expect(atlasProps).toMatchObject({
      interactive: false,
      showCapitalProjects: false,
      showCbbr: true,
      showFacilities: true,
    });
  });

  it("starts from the main map's position without changing it", async () => {
    const { atlasProps, setViewState } = await renderPrintMap({
      selectedBounds: [-74.02, 40.7, -73.97, 40.73],
    });

    expect(atlasProps.viewState).toEqual(mainMapViewState);
    act(() => atlasProps.setViewState({ ...mainMapViewState, zoom: 15 }));
    expect(setViewState).not.toHaveBeenCalled();
  });

  it("falls back to the initial position on a direct load", async () => {
    const { atlasProps } = await renderPrintMap({ hasMapPosition: false });

    expect(atlasProps.viewState).toEqual(INITIAL_VIEW_STATE);
  });

  it("fits the selected geography on a direct load", async () => {
    const { atlasProps } = await renderPrintMap({
      hasMapPosition: false,
      selectedBounds: [-74.02, 40.7, -73.97, 40.73],
    });

    expect(atlasProps.viewState.longitude).toBeCloseTo(-73.995);
    expect(atlasProps.viewState.zoom).toBeGreaterThan(INITIAL_VIEW_STATE.zoom);
  });
});
