import type { Viewport } from "@deck.gl/core";
import { WebMercatorViewport } from "@deck.gl/core";
import { _Tileset2D as Tileset2D } from "@deck.gl/geo-layers";

/**
 * Loads the tiles of a mask layer for the area that the map shows.
 *
 * deck.gl also updates the tileset with the viewport it draws the mask in, which
 * only covers the tiles loaded so far. It would then cancel the tiles outside of
 * that area, and the mask would never grow to cover the whole boundary.
 */
export class MaskTileset extends Tileset2D {
  private mapViewport?: Viewport;

  update(
    viewport: Viewport,
    options?: Parameters<Tileset2D["update"]>[1],
  ): number {
    // Only the mask is drawn with an orthographic projection
    const isMaskViewport =
      viewport instanceof WebMercatorViewport && viewport.orthographic;
    if (!isMaskViewport) this.mapViewport = viewport;

    return super.update(this.mapViewport ?? viewport, options);
  }
}
