import { SolidPolygonLayer } from "@deck.gl/layers";
import { TileMaskPolygonLayer } from "./tile-mask-polygon-layer";

describe("TileMaskPolygonLayer", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns the bottom left and top right of the tile", () => {
    vi.spyOn(SolidPolygonLayer.prototype, "getBounds").mockReturnValue([
      [0.2, 0.1, 0],
      [1, 0.9, 0],
    ]);

    expect(new TileMaskPolygonLayer({ id: "mask" }).getBounds()).toEqual([
      [0.2, 0.9, 0],
      [1, 0.1, 0],
    ]);
  });

  it("returns the same object until the tile's bounds change", () => {
    vi.spyOn(SolidPolygonLayer.prototype, "getBounds").mockReturnValue([
      [0, 0, 0],
      [1, 1, 0],
    ]);
    const layer = new TileMaskPolygonLayer({ id: "mask" });

    expect(layer.getBounds()).toBe(layer.getBounds());
  });

  it("returns null when the tile has no bounds", () => {
    vi.spyOn(SolidPolygonLayer.prototype, "getBounds").mockReturnValue(null);

    expect(new TileMaskPolygonLayer({ id: "mask" }).getBounds()).toBeNull();
  });
});
