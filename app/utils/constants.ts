import type {
  FacilityJurisdiction,
  FacilityType,
  HousingLayerQueryParams,
  SupportingLayerSliceProps,
} from "./types";

export const HOUSING_DATA_OPTIONS: HousingLayerQueryParams["housingData"][] = [
  "cd",
  "nta",
  "boro",
];
export const DEFAULT_HOUSING_DATA: HousingLayerQueryParams["housingData"] =
  "cd";

export const HOUSING_RANGE_OPTIONS: HousingLayerQueryParams["housingRange"][] =
  ["past", "current", "projected"];
export const DEFAULT_HOUSING_RANGE: HousingLayerQueryParams["housingRange"] =
  "projected";

export const FACILITY_TYPES: FacilityType[] = [
  "Public",
  "Non-public",
  "Not specified",
];

export const FACILITY_JURISDICTIONS: FacilityJurisdiction[] = [
  "City",
  "State",
  "Federal",
  "County",
  "Not specified",
];

export const FACILITY_CATEGORY_ID_COLORS = new Map<number, string>([
  [1, "#F0CB32"],
  [2, "#B66AC5"],
  [3, "#58AE57"],
  [4, "#8E8EA9"],
  [5, "#86E3F3"],
  [6, "#4977FA"],
  [7, "#EB9028"],
]);

export const POLICY_AREA_ICONS_MAP: Record<number, string> = {
  1: "health",
  2: "education",
  3: "safety",
  4: "infrastructure",
  5: "housing",
  6: "transportation",
  7: "parks",
  8: "other",
};

export const HOUSING_GROWTH_LAYERS = {
  cd: {
    past: <Array<SupportingLayerSliceProps>>[
      {
        rangeMin: 0,
        rangeMax: 2246,
        rangeLabel: "0 - 2,246",
        colorHex: "#EFF3FF",
        colorRgba: [239, 243, 255, 242],
      },
      {
        rangeMin: 2246,
        rangeMax: 5949,
        rangeLabel: "2,246 - 5,949",
        colorHex: "#BDD7E7",
        colorRgba: [189, 215, 231, 242],
      },
      {
        rangeMin: 5949,
        rangeMax: 9650,
        rangeLabel: "5,949 - 9,650",
        colorHex: "#6BAED6",
        colorRgba: [107, 174, 214, 242],
      },
      {
        rangeMin: 9650,
        rangeMax: 13097,
        rangeLabel: "9,650 - 13,097",
        colorHex: "#3182BD",
        colorRgba: [49, 130, 189, 242],
      },
      {
        rangeMin: 13097,
        rangeMax: 20850,
        rangeLabel: "13,097 - 20,850",
        colorHex: "#08519C",
        colorRgba: [8, 81, 156, 242],
      },
    ],
    current: <Array<SupportingLayerSliceProps>>[
      {
        rangeMin: 0,
        rangeMax: 20740,
        rangeLabel: "0 - 20,740",
        colorHex: "#FFC",
        colorRgba: [255, 255, 204, 242],
      },
      {
        rangeMin: 20740,
        rangeMax: 56779,
        rangeLabel: "20,740 - 56,779",
        colorHex: "#C2E699",
        colorRgba: [194, 230, 153, 242],
      },
      {
        rangeMin: 56779,
        rangeMax: 78030,
        rangeLabel: "56,779 - 78,030",
        colorHex: "#78C679",
        colorRgba: [120, 198, 121, 242],
      },
      {
        rangeMin: 78030,
        rangeMax: 105355,
        rangeLabel: "78,030 - 105,355",
        colorHex: "#31A354",
        colorRgba: [49, 163, 84, 242],
      },
      {
        rangeMin: 105355,
        rangeMax: 140133,
        rangeLabel: "105,355 - 140,133",
        colorHex: "#006837",
        colorRgba: [0, 104, 55, 242],
      },
    ],
    projected: <Array<SupportingLayerSliceProps>>[
      {
        rangeMin: 0,
        rangeMax: 3110,
        rangeLabel: "0 - 3,110",
        colorHex: "#FEEBE2",
        colorRgba: [254, 235, 226, 242],
      },
      {
        rangeMin: 3110,
        rangeMax: 5856,
        rangeLabel: "3,110 - 5,856",
        colorHex: "#FBB4B9",
        colorRgba: [251, 180, 185, 242],
      },
      {
        rangeMin: 5856,
        rangeMax: 9139,
        rangeLabel: "5,856 - 9,139",
        colorHex: "#F768A1",
        colorRgba: [247, 104, 161, 242],
      },
      {
        rangeMin: 9139,
        rangeMax: 17509,
        rangeLabel: "9,139 - 17,509",
        colorHex: "#C51B8A",
        colorRgba: [197, 27, 138, 242],
      },
      {
        rangeMin: 17509,
        rangeMax: 23507,
        rangeLabel: "17,509 - 23,507",
        colorHex: "#7A0177",
        colorRgba: [122, 1, 119, 242],
      },
    ],
  },
  nta: {
    past: <Array<SupportingLayerSliceProps>>[
      {
        rangeMax: 0,
        rangeLabel: "Net loss",
        colorHex: "#CCCCCC",
        colorRgba: [204, 204, 204, 242],
      },
      {
        rangeMin: 0,
        rangeMax: 979,
        rangeLabel: "0 - 979",
        colorHex: "#EFF3FF",
        colorRgba: [239, 243, 255, 242],
      },
      {
        rangeMin: 979,
        rangeMax: 2403,
        rangeLabel: "979 - 2,403",
        colorHex: "#BDD7E7",
        colorRgba: [189, 215, 231, 242],
      },
      {
        rangeMin: 2403,
        rangeMax: 4553,
        rangeLabel: "2,403 - 4,553",
        colorHex: "#6BAED6",
        colorRgba: [107, 174, 214, 242],
      },
      {
        rangeMin: 4553,
        rangeMax: 8397,
        rangeLabel: "4,553 - 8,397",
        colorHex: "#3182BD",
        colorRgba: [49, 130, 189, 242],
      },
      {
        rangeMin: 8397,
        rangeMax: 15562,
        rangeLabel: "8,397 - 15,562",
        colorHex: "#08519C",
        colorRgba: [8, 81, 156, 242],
      },
    ],
    current: <Array<SupportingLayerSliceProps>>[
      {
        rangeMax: 0,
        rangeLabel: "Net loss",
        colorHex: "#CCCCCC",
        colorRgba: [204, 204, 204, 242],
      },
      {
        rangeMin: 0,
        rangeMax: 280,
        rangeLabel: "0 - 280",
        colorHex: "#FFFFCC",
        colorRgba: [255, 255, 204, 242],
      },
      {
        rangeMin: 280,
        rangeMax: 13202,
        rangeLabel: "280 - 13,202",
        colorHex: "#C2E699",
        colorRgba: [194, 230, 153, 242],
      },
      {
        rangeMin: 13202,
        rangeMax: 20883,
        rangeLabel: "13,202 - 20,883",
        colorHex: "#78C679",
        colorRgba: [120, 198, 121, 242],
      },
      {
        rangeMin: 20883,
        rangeMax: 33113,
        rangeLabel: "20,883 - 33,113",
        colorHex: "#31A354",
        colorRgba: [49, 163, 84, 242],
      },
      {
        rangeMin: 33113,
        rangeMax: 57024,
        rangeLabel: "33,113 - 57,024",
        colorHex: "#006837",
        colorRgba: [0, 104, 55, 242],
      },
    ],
    projected: <Array<SupportingLayerSliceProps>>[
      {
        rangeMin: 0,
        rangeMax: 1389,
        rangeLabel: "0 - 1,389",
        colorHex: "#FEEBE2",
        colorRgba: [254, 235, 226, 242],
      },
      {
        rangeMin: 1389,
        rangeMax: 3814,
        rangeLabel: "1,389 - 3,814",
        colorHex: "#FBB4B9",
        colorRgba: [251, 180, 185, 242],
      },
      {
        rangeMin: 3814,
        rangeMax: 7474,
        rangeLabel: "3,814 - 7,474",
        colorHex: "#F768A1",
        colorRgba: [247, 104, 161, 242],
      },
      {
        rangeMin: 7474,
        rangeMax: 12537,
        rangeLabel: "7,474 - 12,537",
        colorHex: "#C51B8A",
        colorRgba: [197, 27, 138, 242],
      },
      {
        rangeMin: 12537,
        rangeMax: 18470,
        rangeLabel: "12,537 - 18,470",
        colorHex: "#7A0177",
        colorRgba: [122, 1, 119, 242],
      },
    ],
  },
  boro: {
    past: <Array<SupportingLayerSliceProps>>[
      {
        rangeMin: 5376,
        rangeMax: 5376,
        rangeLabel: "Staten Island: 5,376",
        colorHex: "#FF8D2A",
        colorRgba: [255, 141, 42, 51],
      },
      {
        rangeMin: 48756,
        rangeMax: 48756,
        rangeLabel: "Bronx: 48,756",
        colorHex: "#FF8D2A",
        colorRgba: [255, 141, 42, 51],
      },
      {
        rangeMin: 53923,
        rangeMax: 53923,
        rangeLabel: "Manhattan: 53,923",
        colorHex: "#FF8D2A",
        colorRgba: [255, 141, 42, 51],
      },
      {
        rangeMin: 56302,
        rangeMax: 56302,
        rangeLabel: "Queens: 56,302",
        colorHex: "#FF8D2A",
        colorRgba: [255, 141, 42, 51],
      },
      {
        rangeMin: 102339,
        rangeMax: 102339,
        rangeLabel: "Brooklyn: 102,339",
        colorHex: "#FF8D2A",
        colorRgba: [255, 141, 42, 51],
      },
    ],
    current: <Array<SupportingLayerSliceProps>>[
      {
        rangeMin: 186027,
        rangeMax: 186027,
        rangeLabel: "Staten Island: 186,027",
        colorHex: "#FF8D2A",
        colorRgba: [255, 141, 42, 51],
      },
      {
        rangeMin: 582102,
        rangeMax: 582102,
        rangeLabel: "Bronx: 582,102",
        colorHex: "#FF8D2A",
        colorRgba: [255, 141, 42, 51],
      },
      {
        rangeMin: 928230,
        rangeMax: 928230,
        rangeLabel: "Queens: 928,230",
        colorHex: "#FF8D2A",
        colorRgba: [255, 141, 42, 51],
      },
      {
        rangeMin: 932652,
        rangeMax: 932652,
        rangeLabel: "Manhattan: 932,652",
        colorHex: "#FF8D2A",
        colorRgba: [255, 141, 42, 51],
      },
      {
        rangeMin: 1130288,
        rangeMax: 1130288,
        rangeLabel: "Brooklyn: 1,130,288",
        colorHex: "#FF8D2A",
        colorRgba: [255, 141, 42, 51],
      },
    ],
    projected: <Array<SupportingLayerSliceProps>>[
      {
        rangeMin: 9367,
        rangeMax: 9367,
        rangeLabel: "Staten Island: 9,367",
        colorHex: "#FF8D2A",
        colorRgba: [255, 141, 42, 51],
      },
      {
        rangeMin: 54622,
        rangeMax: 54622,
        rangeLabel: "Bronx: 54,622",
        colorHex: "#FF8D2A",
        colorRgba: [255, 141, 42, 51],
      },
      {
        rangeMin: 78676,
        rangeMax: 78676,
        rangeLabel: "Manhattan: 78,676",
        colorHex: "#FF8D2A",
        colorRgba: [255, 141, 42, 51],
      },
      {
        rangeMin: 103693,
        rangeMax: 103693,
        rangeLabel: "Queens: 103,693",
        colorHex: "#FF8D2A",
        colorRgba: [255, 141, 42, 51],
      },
      {
        rangeMin: 119072,
        rangeMax: 119072,
        rangeLabel: "Brooklyn: 119,072",
        colorHex: "#FF8D2A",
        colorRgba: [255, 141, 42, 51],
      },
    ],
  },
};
