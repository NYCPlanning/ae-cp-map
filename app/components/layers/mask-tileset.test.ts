import { WebMercatorViewport } from "@deck.gl/core";
import { MaskTileset } from "./mask-tileset";

const mapViewport = new WebMercatorViewport({
  width: 800,
  height: 800,
  longitude: -74,
  latitude: 40.7,
  zoom: 10,
});
const maskViewport = new WebMercatorViewport({
  width: 2046,
  height: 2046,
  longitude: -74.15,
  latitude: 40.58,
  zoom: 13,
  orthographic: true,
});

const getSelectedTileIds = (tileset: MaskTileset) =>
  tileset.selectedTiles?.map(({ id }) => id);

describe("MaskTileset", () => {
  it("keeps the map's tiles when the mask is drawn", () => {
    const tileset = new MaskTileset({ getTileData: async () => null });
    tileset.update(mapViewport);
    const mapTileIds = getSelectedTileIds(tileset);

    tileset.update(maskViewport);

    expect(mapTileIds).not.toHaveLength(0);
    expect(getSelectedTileIds(tileset)).toEqual(mapTileIds);
  });

  it("selects new tiles when the map moves", () => {
    const tileset = new MaskTileset({ getTileData: async () => null });
    tileset.update(mapViewport);
    const mapTileIds = getSelectedTileIds(tileset);

    tileset.update(
      new WebMercatorViewport({ ...mapViewport, longitude: -72, zoom: 12 }),
    );

    expect(getSelectedTileIds(tileset)).not.toEqual(mapTileIds);
  });
});
