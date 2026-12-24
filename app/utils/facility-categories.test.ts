import type { FacilityCategory } from "~/gen";
import {
  getFacilityCategoryFilters,
  getSelectedSubgroupIds,
  hasNoFacilityCategories,
} from "./facility-categories";

const base = { name: "", shortName: "", description: "" };
const categories: FacilityCategory[] = [
  {
    ...base,
    id: 1,
    groups: [
      { ...base, id: 10, subgroups: [100, 101].map((id) => ({ ...base, id })) },
      { ...base, id: 11, subgroups: [{ ...base, id: 110 }] },
    ],
  },
  {
    ...base,
    id: 2,
    groups: [{ ...base, id: 20, subgroups: [{ ...base, id: 200 }] }],
  },
];

describe("facility category filters", () => {
  it.each([
    ["everything", [100, 101, 110, 200], [null, null, null]],
    ["nothing", [], [[], null, null]],
    ["a whole category", [100, 101, 110], [[1], null, null]],
    ["a whole group", [100, 101], [null, [10], null]],
    ["one subgroup", [100], [null, null, [100]]],
    ["a mix", [100, 110, 200], [[2], [11], [100]]],
  ])("converts %s to filters and back", (_, selected, expected) => {
    const filters = getFacilityCategoryFilters(categories, selected);

    expect([
      filters.facilityCategoryIds,
      filters.facilityGroupIds,
      filters.facilitySubgroupIds,
    ]).toEqual(expected);
    expect(getSelectedSubgroupIds(categories, filters)).toEqual(selected);
    expect(hasNoFacilityCategories(filters)).toBe(selected.length === 0);
  });
});
