import { bbox } from "@turf/bbox";
import { circle } from "@turf/circle";
import { ADDRESS_SEARCH_RADIUS } from "~/components/HeaderBar/AddressSearch";

/** [west, south, east, north] */
export type Bounds = [number, number, number, number];

const splitIds = (value: string | null) =>
  value === null || value === "" ? [] : value.split(",");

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

/**
 * Finds the bounding box of the address selected in the URL. Returns null when
 * nothing is selected.
 */
export async function findSelectedGeographyBounds(
  searchParams: URLSearchParams,
): Promise<Bounds | null> {
  return getAddressBounds(searchParams);
}
