import { compareAsc, format, getMonth, getYear } from "date-fns";
import {
  useLocation,
  useNavigate,
  useNavigation,
  useSearchParams,
  SetURLSearchParams,
} from "react-router";
import {
  CommitmentsTotalMin,
  CommitmentsTotalMax,
  CommitmentsTotalMinInputValue,
  CommitmentsTotalMaxInputValue,
  CommitmentsTotalMinSelectValue,
  CommitmentsTotalMaxSelectValue,
  QueryParams,
  LayerParamKey,
} from "./types";

export const formatDistance = (distance: number) => {
  if (distance >= 2640) {
    return `${new Intl.NumberFormat("en", { maximumFractionDigits: 2 }).format(distance / 5280)} mi`;
  }
  return `${distance} ft`;
};

const getFiscalYearForDate = (date: Date): number => {
  const year = getYear(date);
  const month = getMonth(date);
  return month <= 6 ? year : year + 1;
};

export const formatFiscalYearRange = (minDate: Date, maxDate: Date) => {
  return compareAsc(minDate, maxDate) === 0
    ? `FY${getFiscalYearForDate(minDate)}`
    : `FY${getFiscalYearForDate(minDate)}-FY${getFiscalYearForDate(maxDate)}`;
};

export const currentDate = () => {
  return `${format(new Date(), "MM/dd/yyyy")}`;
};

export const handleCommitmentTotalsInputs = (
  commitmentsTotalMin: CommitmentsTotalMin,
  commitmentsTotalMax: CommitmentsTotalMax,
) => {
  let commitmentsTotalMinInputValue = "" as CommitmentsTotalMinInputValue;
  let commitmentsTotalMaxInputValue = "" as CommitmentsTotalMaxInputValue;
  let commitmentsTotalMinSelectValue = "K" as CommitmentsTotalMinSelectValue;
  let commitmentsTotalMaxSelectValue = "K" as CommitmentsTotalMaxSelectValue;
  if (commitmentsTotalMin && parseFloat(commitmentsTotalMin)) {
    if (Math.abs(parseFloat(commitmentsTotalMin)) >= 1000000000) {
      commitmentsTotalMinInputValue = (
        parseFloat(commitmentsTotalMin) / 1000000000
      ).toString();
      commitmentsTotalMinSelectValue = "B";
    } else if (Math.abs(parseFloat(commitmentsTotalMin)) >= 1000000) {
      commitmentsTotalMinInputValue = (
        parseFloat(commitmentsTotalMin) / 1000000
      ).toString();
      commitmentsTotalMinSelectValue = "M";
    } else if (Math.abs(parseFloat(commitmentsTotalMin)) >= 1000) {
      commitmentsTotalMinInputValue = (
        parseFloat(commitmentsTotalMin) / 1000
      ).toString();
    }
  }
  if (commitmentsTotalMax && parseFloat(commitmentsTotalMax)) {
    if (Math.abs(parseFloat(commitmentsTotalMax)) >= 1000000000) {
      commitmentsTotalMaxInputValue = (
        parseFloat(commitmentsTotalMax) / 1000000000
      ).toString();
      commitmentsTotalMaxSelectValue = "B";
    } else if (Math.abs(parseFloat(commitmentsTotalMax)) >= 1000000) {
      commitmentsTotalMaxInputValue = (
        parseFloat(commitmentsTotalMax) / 1000000
      ).toString();
      commitmentsTotalMaxSelectValue = "M";
    } else if (Math.abs(parseFloat(commitmentsTotalMax)) >= 1000) {
      commitmentsTotalMaxInputValue = (
        parseFloat(commitmentsTotalMax) / 1000
      ).toString();
    }
  }

  return {
    commitmentsTotalMinInputValue,
    commitmentsTotalMinSelectValue,
    commitmentsTotalMaxInputValue,
    commitmentsTotalMaxSelectValue,
  };
};

export function getMultiplier(multiplier: string) {
  switch (multiplier) {
    case "B":
      return 1000000000;
    case "M":
      return 1000000;
    case "K":
      return 1000;
    default:
      return 1;
  }
}

export interface CheckCommitmentTotalInputsAreValidProps {
  commitmentsTotalMinInputValue: CommitmentsTotalMinInputValue;
  commitmentsTotalMaxInputValue: CommitmentsTotalMaxInputValue;
  commitmentsTotalMinSelectValue: CommitmentsTotalMinSelectValue;
  commitmentsTotalMaxSelectValue: CommitmentsTotalMaxSelectValue;
}

export const checkCommitmentTotalInputsAreValid = ({
  commitmentsTotalMinInputValue,
  commitmentsTotalMaxInputValue,
  commitmentsTotalMinSelectValue,
  commitmentsTotalMaxSelectValue,
}: CheckCommitmentTotalInputsAreValidProps) => {
  if (!commitmentsTotalMinInputValue || !commitmentsTotalMaxInputValue)
    return true;
  const min =
    parseFloat(commitmentsTotalMinInputValue) *
    getMultiplier(commitmentsTotalMinSelectValue);
  const max =
    parseFloat(commitmentsTotalMaxInputValue) *
    getMultiplier(commitmentsTotalMaxSelectValue);
  if (min <= max) return true;
  return false;
};

export function formatResultsTotal(total: number) {
  /****
   * Tabs have counts in parentheses. Any number than can be rounded up to a thousand
   * or more should be rounded up and displayed with an abbreviation (i.e., 1K, 2K,
   * 3K). Include one decimal point if needed (i.e., 1.5K)
   ****/
  if (total >= 10000) {
    return `${(total / 1000).toFixed(0)}K`;
  } else if (total >= 1000) {
    return `${(total / 1000).toFixed(1)}K`.replace(".0", "");
  }
  return total;
}

// from https://www.jacobparis.com/content/remix-pagination
export function setNewSearchParams(
  searchParams: URLSearchParams,
  changes: QueryParams,
) {
  const CAPITAL_PROJECTS_SEARCH_PARAMS = [
    "managingAgency",
    "agencyBudget",
    "commitmentsTotalMin",
    "commitmentsTotalMax",
  ];
  const CBBR_SEARCH_PARAMS = [
    "cbbrPolicyAreaId",
    "cbbrNeedGroupId",
    "cbbrAgencyInitials",
    "cbbrAgencyCategoryResponseIds",
  ];
  const FACILITY_SEARCH_PARAMS = [
    "facilityJurisdictions",
    "facilityTypes",
    "facilityCategoryIds",
    "facilityGroupIds",
    "facilitySubgroupIds",
  ];
  const GEO_SEARCH_PARAMS = ["boundaryType", "boroughId", "boundaryId"];

  const newSearchParams = new URLSearchParams(searchParams);

  for (const [key, value] of Object.entries(changes)) {
    if (value === undefined || value === null) {
      newSearchParams.delete(key);
      continue;
    }
    newSearchParams.set(key, String(value));
    if (CAPITAL_PROJECTS_SEARCH_PARAMS.includes(key)) {
      newSearchParams.delete("cpPage");
    }
    if (CBBR_SEARCH_PARAMS.includes(key)) {
      newSearchParams.delete("cbbrPage");
    }
    if (FACILITY_SEARCH_PARAMS.includes(key)) {
      newSearchParams.delete("facilitiesPage");
    }
    if (GEO_SEARCH_PARAMS.includes(key)) {
      newSearchParams.delete("cpPage");
      newSearchParams.delete("cbbrPage");
      newSearchParams.delete("facilitiesPage");
    }
  }

  return newSearchParams;
}

/**
 * Reads the search params from the URL. The URL only changes once the loaders
 * finish, so while they run this reads the params that the app is navigating to.
 */
export function useLatestSearchParams() {
  const { search: currentUrlParams } = useLocation();
  const { location: nextLocation } = useNavigation();
  const isNavigationInProgress = nextLocation !== undefined;

  return new URLSearchParams(
    isNavigationInProgress ? nextLocation.search : currentUrlParams,
  );
}

// React Router updates the page at a low priority by default. That's too late for
// a checkbox to respond to a click, or for the next click to see this one.
const SHOW_CHANGES_IMMEDIATELY = { flushSync: true };

export function useUpdateSearchParams(): [
  URLSearchParams,
  (changes: QueryParams) => void,
  SetURLSearchParams,
] {
  const [searchParams, setSearchParams] = useSearchParams();
  const latestSearchParams = useLatestSearchParams();
  const navigate = useNavigate();
  const updateSearchParams = (changes: QueryParams) => {
    navigate(
      {
        search: setNewSearchParams(latestSearchParams, changes)
          .toString()
          .replace(/%2C/g, ","),
      },
      SHOW_CHANGES_IMMEDIATELY,
    );
  };
  return [searchParams, updateSearchParams, setSearchParams];
}

export function useDismissWelcomeAndUpdateSearchParams() {
  const latestSearchParams = useLatestSearchParams();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dismissWelcomeAndUpdateSearchParams = (
    newPath: string,
    changes: QueryParams,
  ) => {
    if (pathname === "/") {
      const nextSearchParams = setNewSearchParams(latestSearchParams, changes);
      navigate(
        {
          pathname: newPath,
          search: nextSearchParams.toString().replace(/%2C/g, ","),
        },
        { replace: true, ...SHOW_CHANGES_IMMEDIATELY },
      );
    } else {
      navigate(
        {
          search: setNewSearchParams(latestSearchParams, changes)
            .toString()
            .replace(/%2C/g, ","),
        },
        SHOW_CHANGES_IMMEDIATELY,
      );
    }
  };
  return dismissWelcomeAndUpdateSearchParams;
}

/**
 * Splits a comma-separated search param into a list of strings. An empty param
 * is an empty list.
 *
 * @example
 * splitSearchParam("Public,Non-public"); // ["Public", "Non-public"]
 * splitSearchParam(""); // []
 * splitSearchParam(null); // null
 */
export function splitSearchParam<T extends string = string>(
  param: string | null,
) {
  if (param === null) return null;
  return param === "" ? [] : (param.split(",") as T[]);
}

/**
 * Splits a comma-separated search param into a list of numbers. An empty param
 * is an empty list.
 *
 * @example
 * splitNumericSearchParam("1,20"); // [1, 20]
 * splitNumericSearchParam(""); // []
 * splitNumericSearchParam(null); // null
 */
export function splitNumericSearchParam(param: string | null) {
  return splitSearchParam(param)?.map((value) => parseInt(value)) ?? null;
}

export function getMapLayers(layerParams: string | null) {
  if (layerParams === null) return ["capitalProjects"] as LayerParamKey[];
  if (layerParams === "") return [] as LayerParamKey[];
  return layerParams.split(",") as LayerParamKey[];
}

export function getNewMapLayerQueryParams({
  toggledLayer,
  currentLayersParam,
}: {
  toggledLayer: LayerParamKey;
  currentLayersParam: string | null;
}) {
  const oldLayers: LayerParamKey[] = getMapLayers(currentLayersParam);
  let newLayers: LayerParamKey[];
  if (oldLayers.includes(toggledLayer)) {
    newLayers = oldLayers.filter((layer) => layer !== toggledLayer);
  } else {
    newLayers = [...oldLayers, toggledLayer];
  }
  return newLayers.join(",") === "capitalProjects" ? null : newLayers;
}
