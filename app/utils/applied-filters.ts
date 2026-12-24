import type {
  FacilityJurisdiction,
  FacilityType,
  HousingLayerQueryParams,
} from "./types";
import {
  splitNumericSearchParam,
  splitSearchParam,
  useLatestSearchParams,
} from "./utils";

// The filters of each layer. The names are also the names of the search params.
export const CAPITAL_PROJECT_FILTERS = [
  "managingAgency",
  "agencyBudget",
  "commitmentsTotalMin",
  "commitmentsTotalMax",
] as const;

export const CBBR_FILTERS = [
  "cbbrPolicyAreaId",
  "cbbrNeedGroupId",
  "cbbrAgencyInitials",
  "cbbrAgencyCategoryResponseIds",
] as const;

export const FACILITY_FILTERS = [
  "facilityTypes",
  "facilityOversightAgency",
  "facilityJurisdictions",
  "facilityCategoryIds",
  "facilityGroupIds",
  "facilitySubgroupIds",
] as const;

export const HOUSING_GROWTH_FILTERS = ["housingData", "housingRange"] as const;

type FilterName =
  | (typeof CAPITAL_PROJECT_FILTERS)[number]
  | (typeof CBBR_FILTERS)[number]
  | (typeof FACILITY_FILTERS)[number]
  | (typeof HOUSING_GROWTH_FILTERS)[number];

type FilterValues = {
  managingAgency: string | null;
  agencyBudget: string | null;
  commitmentsTotalMin: string | null;
  commitmentsTotalMax: string | null;
  cbbrPolicyAreaId: number | null;
  cbbrNeedGroupId: number | null;
  cbbrAgencyInitials: string | null;
  cbbrAgencyCategoryResponseIds: number[] | null;
  facilityTypes: FacilityType[] | null;
  facilityOversightAgency: string | null;
  facilityJurisdictions: FacilityJurisdiction[] | null;
  facilityCategoryIds: number[] | null;
  facilityGroupIds: number[] | null;
  facilitySubgroupIds: number[] | null;
  // These always have a value, so they have defaults instead of null
  housingData: HousingLayerQueryParams["housingData"];
  housingRange: HousingLayerQueryParams["housingRange"];
};

/**
 * The filters that the user applied to each layer. Has exactly the filters in
 * the lists above.
 *
 * Null means that a filter is not applied, so everything shows. An empty list
 * means that the user unselected every option, so nothing shows.
 */
export type AppliedFilters = Pick<FilterValues, FilterName>;

/**
 * Reads the applied filters from the URL, which is the only place that keeps
 * them. Use this in loaders, and useAppliedFilters in components.
 */
export function getAppliedFilters(
  searchParams: URLSearchParams,
): AppliedFilters {
  const getId = (key: string) => {
    const param = searchParams.get(key);
    return param === null ? null : parseInt(param);
  };

  return {
    managingAgency: searchParams.get("managingAgency"),
    agencyBudget: searchParams.get("agencyBudget"),
    commitmentsTotalMin: searchParams.get("commitmentsTotalMin"),
    commitmentsTotalMax: searchParams.get("commitmentsTotalMax"),
    cbbrPolicyAreaId: getId("cbbrPolicyAreaId"),
    cbbrNeedGroupId: getId("cbbrNeedGroupId"),
    cbbrAgencyInitials: searchParams.get("cbbrAgencyInitials"),
    cbbrAgencyCategoryResponseIds: splitNumericSearchParam(
      searchParams.get("cbbrAgencyCategoryResponseIds"),
    ),
    facilityTypes: splitSearchParam(searchParams.get("facilityTypes")),
    facilityOversightAgency: searchParams.get("facilityOversightAgency"),
    facilityJurisdictions: splitSearchParam(
      searchParams.get("facilityJurisdictions"),
    ),
    facilityCategoryIds: splitNumericSearchParam(
      searchParams.get("facilityCategoryIds"),
    ),
    facilityGroupIds: splitNumericSearchParam(
      searchParams.get("facilityGroupIds"),
    ),
    facilitySubgroupIds: splitNumericSearchParam(
      searchParams.get("facilitySubgroupIds"),
    ),
    housingData: (searchParams.get("housingData") ||
      "cd") as AppliedFilters["housingData"],
    housingRange: (searchParams.get("housingRange") ||
      "projected") as AppliedFilters["housingRange"],
  };
}

/** Reads the applied filters, and updates as soon as the user changes them */
export function useAppliedFilters() {
  return getAppliedFilters(useLatestSearchParams());
}

/**
 * The search param changes that turn off filters
 *
 * @example
 * clearFilters(["managingAgency", "agencyBudget"]); // { managingAgency: null, agencyBudget: null }
 */
export function clearFilters<Name extends FilterName>(names: readonly Name[]) {
  return Object.fromEntries(names.map((name) => [name, null])) as Record<
    Name,
    null
  >;
}

/**
 * Selects or unselects one option of a filter. Selecting every option is the
 * same as not applying the filter, so it returns null.
 *
 * @example
 * toggleFilterOption(null, "City", ["City", "State"]); // ["State"]
 * toggleFilterOption(["State"], "State", ["City", "State"]); // []
 * toggleFilterOption(["State"], "City", ["City", "State"]); // null
 */
export function toggleFilterOption<T>(
  selected: T[] | null,
  option: T,
  options: readonly T[],
): T[] | null {
  const current = selected ?? [...options];
  const next = current.includes(option)
    ? current.filter((item) => item !== option)
    : [...current, option];
  return options.every((item) => next.includes(item)) ? null : next;
}
