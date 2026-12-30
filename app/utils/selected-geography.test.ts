import {
  findBoroughGeoJsonByBoroughId,
  findCityCouncilDistrictGeoJsonByCityCouncilDistrictId,
  findCommunityDistrictGeoJsonByBoroughIdCommunityDistrictId,
} from "~/gen";
import { findSelectedGeographyBounds } from "./selected-geography";

vi.mock("~/gen", () => ({
  findBoroughGeoJsonByBoroughId: vi.fn(),
  findCityCouncilDistrictGeoJsonByCityCouncilDistrictId: vi.fn(),
  findCommunityDistrictGeoJsonByBoroughIdCommunityDistrictId: vi.fn(),
}));

const createGeoJson = (west: number, south: number) =>
  ({
    geometry: {
      type: "MultiPolygon",
      coordinates: [
        [
          [
            [west, south],
            [west + 0.1, south],
            [west + 0.1, south + 0.1],
            [west, south],
          ],
        ],
      ],
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
  }) as any;

const find = (search: string) =>
  findSelectedGeographyBounds(new URLSearchParams(search));

describe("findSelectedGeographyBounds", () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it("returns null when nothing is selected", async () => {
    await expect(find("")).resolves.toBeNull();
    await expect(find("boundaryType=cd")).resolves.toBeNull();
  });

  it("covers every selected borough", async () => {
    vi.mocked(findBoroughGeoJsonByBoroughId)
      .mockResolvedValueOnce(createGeoJson(-74, 40))
      .mockResolvedValueOnce(createGeoJson(-73.5, 40.5));

    const bounds = await find("boundaryType=borough&boroughIds=1,2");

    expect(bounds?.[0]).toBeCloseTo(-74);
    expect(bounds?.[1]).toBeCloseTo(40);
    expect(bounds?.[2]).toBeCloseTo(-73.4);
    expect(bounds?.[3]).toBeCloseTo(40.6);
  });

  it.each([
    "boundaryType=cd&communityDistrictIds=305",
    "boundaryType=cd&boroughId=3&boundaryId=05",
  ])("finds the community district in %s", async (search) => {
    vi.mocked(
      findCommunityDistrictGeoJsonByBoroughIdCommunityDistrictId,
    ).mockResolvedValue(createGeoJson(-74, 40));

    await expect(find(search)).resolves.not.toBeNull();
    expect(
      findCommunityDistrictGeoJsonByBoroughIdCommunityDistrictId,
    ).toHaveBeenCalledWith("3", "05", expect.anything());
  });

  it.each([
    "boundaryType=ccd&cityCouncilDistrictIds=12",
    "boundaryType=ccd&boundaryId=12",
  ])("finds the city council district in %s", async (search) => {
    vi.mocked(
      findCityCouncilDistrictGeoJsonByCityCouncilDistrictId,
    ).mockResolvedValue(createGeoJson(-74, 40));

    await expect(find(search)).resolves.not.toBeNull();
    expect(
      findCityCouncilDistrictGeoJsonByCityCouncilDistrictId,
    ).toHaveBeenCalledWith("12", expect.anything());
  });

  it("returns null when the boundary cannot be loaded", async () => {
    vi.mocked(findBoroughGeoJsonByBoroughId).mockRejectedValue(new Error());

    await expect(find("boundaryType=borough&boroughIds=9")).resolves.toBeNull();
  });

  it("covers the radius around an address", async () => {
    const [west, south, east, north] = (await find(
      "pin=-74,40.7&radius=5280",
    )) as number[];

    // A mile is about 0.0145 degrees of latitude
    expect(north - 40.7).toBeCloseTo(0.0145, 3);
    expect(40.7 - south).toBeCloseTo(0.0145, 3);
    expect((west + east) / 2).toBeCloseTo(-74);
  });

  it("uses the address itself when there is no valid radius", async () => {
    await expect(find("pin=-74,40.7")).resolves.toEqual([-74, 40.7, -74, 40.7]);
    await expect(find("pin=-74,40.7&radius=1")).resolves.toEqual([
      -74, 40.7, -74, 40.7,
    ]);
  });
});
