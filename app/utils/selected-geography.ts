import { bbox } from "@turf/bbox";
import { circle } from "@turf/circle";
import type { Geometry } from "geojson";
import { ADDRESS_SEARCH_RADIUS } from "~/components/HeaderBar/AddressSearch";
import {
  findBoroughGeoJsonByBoroughId,
  findCityCouncilDistrictGeoJsonByCityCouncilDistrictId,
  findCommunityDistrictGeoJsonByBoroughIdCommunityDistrictId,
} from "~/gen";
import { env } from "./env";

/** [west, south, east, north] */
export type Bounds = [number, number, number, number];

const splitIds = (value: string | null) =>
  value === null || value === "" ? [] : value.split(",");

const mergeBounds = (bounds: Bounds[]): Bounds => [
  Math.min(...bounds.map(([west]) => west)),
  Math.min(...bounds.map(([, south]) => south)),
  Math.max(...bounds.map(([, , east]) => east)),
  Math.max(...bounds.map(([, , , north]) => north)),
];

function getAddressBounds(searchParams: URLSearchParams): Bounds | null {
  const [longitude, latitude] = splitIds(searchParams.get("pin")).map(
    parseFloat,
  );
  if (!Number.isFinite(longitude) || !Number.isFinite(latitude)) return null;

  const radius = parseInt(searchParams.get("radius") ?? "");
  if (
    radius >= ADDRESS_SEARCH_RADIUS.MIN &&
    radius <= ADDRESS_SEARCH_RADIUS.MAX
  ) {
    return bbox(
      circle([longitude, latitude], radius, { units: "feet" }),
    ) as Bounds;
  }
  return [longitude, latitude, longitude, latitude];
}

function findBoundaryGeoJsons(searchParams: URLSearchParams) {
  const config = { baseURL: `${env.zoningApiUrl}/api` };
  const boundaryId = searchParams.get("boundaryId");
  const boroughId = searchParams.get("boroughId");

  switch (searchParams.get("boundaryType")) {
    case "borough":
      return splitIds(searchParams.get("boroughIds")).map((id) =>
        findBoroughGeoJsonByBoroughId(id, config),
      );
    case "ccd":
      return (
        boundaryId === null
          ? splitIds(searchParams.get("cityCouncilDistrictIds"))
          : [boundaryId]
      ).map((id) =>
        findCityCouncilDistrictGeoJsonByCityCouncilDistrictId(id, config),
      );
    case "cd":
      return (
        boundaryId === null || boroughId === null
          ? splitIds(searchParams.get("communityDistrictIds"))
          : [`${boroughId}${boundaryId}`]
      ).map((id) =>
        findCommunityDistrictGeoJsonByBoroughIdCommunityDistrictId(
          id.slice(0, 1),
          id.slice(1),
          config,
        ),
      );
    default:
      return [];
  }
}

/**
 * Finds the bounding box of the address or boundaries selected in the URL.
 * Returns null when nothing is selected, or when no boundary could be loaded:
 * the bounds only frame the map, so a failure should not take the page down.
 */
export async function findSelectedGeographyBounds(
  searchParams: URLSearchParams,
): Promise<Bounds | null> {
  const addressBounds = getAddressBounds(searchParams);
  if (addressBounds !== null) return addressBounds;

  const results = await Promise.allSettled(findBoundaryGeoJsons(searchParams));
  const bounds = results.flatMap((result) =>
    result.status === "fulfilled"
      ? [bbox(result.value.geometry as Geometry) as Bounds]
      : [],
  );
  return bounds.length === 0 ? null : mergeBounds(bounds);
}
