import { SolidPolygonLayer } from "@deck.gl/layers";

type LayerBounds = NonNullable<ReturnType<SolidPolygonLayer["getBounds"]>>;

// deck.gl redraws the mask when a layer's bounds are a new object, so the same
// source bounds must always give the same flipped bounds
const flippedBoundsCache = new WeakMap<LayerBounds, LayerBounds>();

/**
 * A polygon layer for vector tiles that are used as a mask.
 *
 * To size the mask, deck.gl joins the bounds of every tile and expects each one
 * as [bottom left, top right]. Tile coordinates have their origin at the top
 * left, so their minimum is the top left instead. Left alone, the mask loses its
 * top and bottom rows of tiles, and hides all of the data when the map is only
 * two rows tall.
 */
export class TileMaskPolygonLayer extends SolidPolygonLayer {
  static layerName = "TileMaskPolygonLayer";

  getBounds() {
    const bounds = super.getBounds();
    if (!bounds) return bounds;

    const cachedBounds = flippedBoundsCache.get(bounds);
    if (cachedBounds !== undefined) return cachedBounds;

    const [[minX, minY], [maxX, maxY]] = bounds;
    const flippedBounds: LayerBounds = [
      [minX, maxY, 0],
      [maxX, minY, 0],
    ];
    flippedBoundsCache.set(bounds, flippedBounds);
    return flippedBounds;
  }
}
