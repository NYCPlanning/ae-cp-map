import { findSelectedGeographyBounds } from "./selected-geography";

const find = (search: string) =>
  findSelectedGeographyBounds(new URLSearchParams(search));

describe("findSelectedGeographyBounds", () => {
  it("returns null when nothing is selected", async () => {
    await expect(find("")).resolves.toBeNull();
    await expect(find("boundaryType=cd")).resolves.toBeNull();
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
