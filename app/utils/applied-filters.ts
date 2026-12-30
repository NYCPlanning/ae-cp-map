import {
  DEFAULT_HOUSING_DATA,
  DEFAULT_HOUSING_RANGE,
  HOUSING_DATA_OPTIONS,
  HOUSING_RANGE_OPTIONS,
} from "./constants";
import type {
  FacilityJurisdiction,
  FacilityType,
  HousingLayerQueryParams,
} from "./types";
import { splitSearchParam, useLatestSearchParams } from "./utils";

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
 * Null and an empty list mean different things in the filters with many options:
 * - null: the filter is not applied, so everything is shown
 * - []: the user unselected every option, so nothing is shown
 */
export type AppliedFilters = Pick<FilterValues, FilterName>;

/**
 * Reads the applied filters from the URL.
 * Use getAppliedFilters in loaders (while fetching data), and useAppliedFilters in components.
 */
export function getAppliedFilters(
  searchParams: URLSearchParams,
): AppliedFilters {
  const getId = (key: string) => {
    const param = searchParams.get(key);
    return param === null ? null : parseInt(param);
  };

  const housingData = searchParams.get("housingData");
  const housingRange = searchParams.get("housingRange");

  return {
    managingAgency: searchParams.get("managingAgency"),
    agencyBudget: searchParams.get("agencyBudget"),
    commitmentsTotalMin: searchParams.get("commitmentsTotalMin"),
    commitmentsTotalMax: searchParams.get("commitmentsTotalMax"),
    cbbrPolicyAreaId: getId("cbbrPolicyAreaId"),
    cbbrNeedGroupId: getId("cbbrNeedGroupId"),
    cbbrAgencyInitials: searchParams.get("cbbrAgencyInitials"),
    cbbrAgencyCategoryResponseIds: splitSearchParam(
      searchParams.get("cbbrAgencyCategoryResponseIds"),
      parseInt,
    ),
    facilityTypes: splitSearchParam(searchParams.get("facilityTypes")),
    facilityOversightAgency: searchParams.get("facilityOversightAgency"),
    facilityJurisdictions: splitSearchParam(
      searchParams.get("facilityJurisdictions"),
    ),
    facilityCategoryIds: splitSearchParam(
      searchParams.get("facilityCategoryIds"),
      parseInt,
    ),
    facilityGroupIds: splitSearchParam(
      searchParams.get("facilityGroupIds"),
      parseInt,
    ),
    facilitySubgroupIds: splitSearchParam(
      searchParams.get("facilitySubgroupIds"),
      parseInt,
    ),
    housingData:
      HOUSING_DATA_OPTIONS.find((option) => option === housingData) ??
      DEFAULT_HOUSING_DATA,
    housingRange:
      HOUSING_RANGE_OPTIONS.find((option) => option === housingRange) ??
      DEFAULT_HOUSING_RANGE,
  };
}

/** Reads the applied filters, updating on user click instead of after the loaders finish */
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
 * updateSelectedCheckboxOptions(null, "City", ["City", "State"]); // ["State"]
 * updateSelectedCheckboxOptions(["State"], "State", ["City", "State"]); // []
 * updateSelectedCheckboxOptions(["State"], "City", ["City", "State"]); // null
 */
export function updateSelectedCheckboxOptions<T>(
  currentOptions: T[] | null,
  option: T,
  allOptions: readonly T[],
): T[] | null {
  const selectedOptions = currentOptions ?? [...allOptions];
  const nextOptions = selectedOptions.includes(option)
    ? selectedOptions.filter((selectedOption) => selectedOption !== option)
    : [...selectedOptions, option];
  return allOptions.every((anyOption) => nextOptions.includes(anyOption))
    ? null
    : nextOptions;
}
