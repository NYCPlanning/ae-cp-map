import type { FacilityCategory } from "~/gen";
import type { AppliedFilters } from "./applied-filters";

type FacilityCategoryFilters = Pick<
  AppliedFilters,
  "facilityCategoryIds" | "facilityGroupIds" | "facilitySubgroupIds"
>;

const isApplied = (filters: FacilityCategoryFilters) =>
  filters.facilityCategoryIds !== null ||
  filters.facilityGroupIds !== null ||
  filters.facilitySubgroupIds !== null;

/** Whether a facility matches the category filters. It only has to match one. */
export function isInFacilityCategories(
  ids: { categoryId: number; groupId: number; subgroupId: number },
  filters: FacilityCategoryFilters,
) {
  return (
    !isApplied(filters) ||
    Boolean(filters.facilityCategoryIds?.includes(ids.categoryId)) ||
    Boolean(filters.facilityGroupIds?.includes(ids.groupId)) ||
    Boolean(filters.facilitySubgroupIds?.includes(ids.subgroupId))
  );
}

/** Whether the user unselected every category, group and subgroup */
export function hasNoFacilityCategories(filters: FacilityCategoryFilters) {
  return (
    isApplied(filters) &&
    !filters.facilityCategoryIds?.length &&
    !filters.facilityGroupIds?.length &&
    !filters.facilitySubgroupIds?.length
  );
}

export const getCategorySubgroupIds = (category: FacilityCategory) =>
  category.groups.flatMap(({ subgroups }) => subgroups.map(({ id }) => id));

/** Expands the category filters into the subgroups that they select */
export function getSelectedSubgroupIds(
  categories: FacilityCategory[],
  filters: FacilityCategoryFilters,
) {
  return categories.flatMap((category) =>
    category.groups.flatMap((group) =>
      group.subgroups
        .map(({ id }) => id)
        .filter((subgroupId) =>
          isInFacilityCategories(
            { categoryId: category.id, groupId: group.id, subgroupId },
            filters,
          ),
        ),
    ),
  );
}

/**
 * The opposite of getSelectedSubgroupIds. Keeps the URL short by using the id of
 * a category or group when all of its subgroups are selected.
 */
export function getFacilityCategoryFilters(
  categories: FacilityCategory[],
  selectedSubgroupIds: number[],
): FacilityCategoryFilters {
  const isEverySelected = (ids: number[]) =>
    ids.length > 0 && ids.every((id) => selectedSubgroupIds.includes(id));

  if (isEverySelected(categories.flatMap(getCategorySubgroupIds))) {
    return {
      facilityCategoryIds: null,
      facilityGroupIds: null,
      facilitySubgroupIds: null,
    };
  }

  const facilityCategoryIds: number[] = [];
  const facilityGroupIds: number[] = [];
  const facilitySubgroupIds: number[] = [];
  for (const category of categories) {
    if (isEverySelected(getCategorySubgroupIds(category))) {
      facilityCategoryIds.push(category.id);
      continue;
    }
    for (const group of category.groups) {
      const subgroupIds = group.subgroups.map(({ id }) => id);
      if (isEverySelected(subgroupIds)) {
        facilityGroupIds.push(group.id);
      } else {
        facilitySubgroupIds.push(
          ...subgroupIds.filter((id) => selectedSubgroupIds.includes(id)),
        );
      }
    }
  }

  const isNothingSelected =
    facilityGroupIds.length === 0 && facilitySubgroupIds.length === 0;
  return {
    // An empty list means that nothing is selected
    facilityCategoryIds:
      facilityCategoryIds.length > 0 || isNothingSelected
        ? facilityCategoryIds
        : null,
    facilityGroupIds: facilityGroupIds.length > 0 ? facilityGroupIds : null,
    facilitySubgroupIds:
      facilitySubgroupIds.length > 0 ? facilitySubgroupIds : null,
  };
}
