import {
  DataFilterExtension,
  DataFilterExtensionProps,
} from "@deck.gl/extensions";
import { MVTLayer } from "@deck.gl/geo-layers";
import { env } from "~/utils/env";
import { useSearchParams } from "react-router";
import {
  BoroughId,
  BoroughIds,
  BoundaryId,
  BoundaryType,
} from "../../utils/types";
import { CommunityDistrictProperties } from "./useCommunityDistrictsLayer.client";
import { ADDRESS_SEARCH_RADIUS } from "~/components/HeaderBar/AddressSearch";
import { GeoJsonLayer } from "@deck.gl/layers";
import { circle } from "@turf/circle";
import { MaskTileset } from "./mask-tileset";
import { TileMaskPolygonLayer } from "./tile-mask-polygon-layer";

const { zoningApiUrl } = env;

const TILE_MASK_SUB_LAYER_PROPS = {
  "polygons-fill": { type: TileMaskPolygonLayer },
};

export function useBoundaryMVTMask({
  addressSearchSliderValue,
}: {
  addressSearchSliderValue: number | undefined;
}) {
  const [searchParams] = useSearchParams();
  const boundaryType = searchParams.get("boundaryType") as BoundaryType;
  const boroughId = searchParams.get("boroughId") as BoroughId;
  const boroughIdsString = searchParams.get("boroughIds");
  const boroughIds =
    boroughIdsString !== null
      ? (boroughIdsString.split(",") as BoroughIds)
      : (null as BoroughIds);
  const boundaryId = searchParams.get("boundaryId") as BoundaryId;
  const cityCouncilDistrictIdsString = searchParams.get(
    "cityCouncilDistrictIds",
  );
  const cityCouncilDistrictIds =
    cityCouncilDistrictIdsString !== null
      ? cityCouncilDistrictIdsString.split(",")
      : boundaryId === null
        ? []
        : [boundaryId];
  const communityDistrictIdsString = searchParams.get(
    "communityDistrictIds",
  ) as string;
  const communityDistrictIds =
    communityDistrictIdsString !== null
      ? communityDistrictIdsString.split(",")
      : boroughId === null || boundaryId === null
        ? []
        : [`${boroughId}${boundaryId}`];

  const bufferParam = searchParams.get("radius");
  const buffer = bufferParam === null ? -1 : parseInt(bufferParam);
  const pin = searchParams.get("pin");
  const [lon, lat] =
    pin === null
      ? [undefined, undefined]
      : pin.split(",").map((d) => parseFloat(d));

  if (
    buffer >= ADDRESS_SEARCH_RADIUS.MIN &&
    buffer <= ADDRESS_SEARCH_RADIUS.MAX &&
    lon !== undefined &&
    lat !== undefined &&
    addressSearchSliderValue !== undefined
  ) {
    const radiusFilterLayerData = circle([lon, lat], addressSearchSliderValue, {
      units: "feet",
    });
    return new GeoJsonLayer({
      id: "boundary-mvt",
      data: radiusFilterLayerData,
      operation: "mask",
    });
  }

  switch (boundaryType) {
    case "cd":
      return new MVTLayer<unknown, DataFilterExtensionProps>({
        id: "boundary-mvt",
        data: [`${zoningApiUrl}/api/community-districts/{z}/{x}/{y}.pbf`],
        // https://github.com/visgl/deck.gl/issues/8919#issuecomment-2134505299
        binary: false,
        getFilterCategory: ({
          properties,
        }: {
          properties: CommunityDistrictProperties;
        }) => {
          return properties.boroughIdCommunityDistrictId;
        },
        filterCategories: communityDistrictIds,
        extensions: [
          new DataFilterExtension({
            categorySize: 1,
          }),
        ],
        operation: "mask",
        TilesetClass: MaskTileset,
        _subLayerProps: TILE_MASK_SUB_LAYER_PROPS,
      });
    case "borough":
      return new MVTLayer<unknown, DataFilterExtensionProps>({
        id: "boundary-mvt",
        data: [`${zoningApiUrl}/api/boroughs/{z}/{x}/{y}.pbf`],
        binary: false,
        getFilterCategory: ({ properties }) => properties.id,
        filterCategories: boroughIds ? boroughIds : [""],
        extensions: [
          new DataFilterExtension({
            categorySize: 1,
          }),
        ],
        operation: "mask",
        TilesetClass: MaskTileset,
        _subLayerProps: TILE_MASK_SUB_LAYER_PROPS,
      });
    case "ccd":
      return new MVTLayer<unknown, DataFilterExtensionProps>({
        id: "boundary-mvt",
        data: [`${zoningApiUrl}/api/city-council-districts/{z}/{x}/{y}.pbf`],
        // https://github.com/visgl/deck.gl/issues/8919#issuecomment-2134505299
        binary: false,
        getFilterCategory: ({ properties }) => properties.id,
        filterCategories: cityCouncilDistrictIds,
        extensions: [
          new DataFilterExtension({
            categorySize: 1,
          }),
        ],
        operation: "mask",
        TilesetClass: MaskTileset,
        _subLayerProps: TILE_MASK_SUB_LAYER_PROPS,
      });
    default:
      return;
  }
}
