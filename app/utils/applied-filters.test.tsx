import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import {
  createRoutesStub,
  type LoaderFunction,
  useSearchParams,
} from "react-router";
import {
  getAppliedFilters,
  updateSelectedCheckboxOptions,
  useAppliedFilters,
} from "./applied-filters";
import { DEFAULT_HOUSING_DATA, DEFAULT_HOUSING_RANGE } from "./constants";

describe("getAppliedFilters", () => {
  it("returns null and the housing growth defaults when the URL has no filters", () => {
    expect(getAppliedFilters(new URLSearchParams())).toEqual({
      managingAgency: null,
      agencyBudget: null,
      commitmentsTotalMin: null,
      commitmentsTotalMax: null,
      cbbrPolicyAreaId: null,
      cbbrNeedGroupId: null,
      cbbrAgencyInitials: null,
      cbbrAgencyCategoryResponseIds: null,
      facilityTypes: null,
      facilityOversightAgency: null,
      facilityJurisdictions: null,
      facilityCategoryIds: null,
      facilityGroupIds: null,
      facilitySubgroupIds: null,
      housingData: DEFAULT_HOUSING_DATA,
      housingRange: DEFAULT_HOUSING_RANGE,
    });
  });

  it("reads every filter from the URL", () => {
    const searchParams = new URLSearchParams({
      managingAgency: "BPL",
      agencyBudget: "HN",
      commitmentsTotalMin: "10000.00",
      commitmentsTotalMax: "100000000000.00",
      cbbrPolicyAreaId: "2",
      cbbrNeedGroupId: "6",
      cbbrAgencyInitials: "ACS",
      cbbrAgencyCategoryResponseIds: "1,2",
      facilityTypes: "Public,Not specified",
      facilityOversightAgency: "DPR",
      facilityJurisdictions: "City",
      facilityCategoryIds: "3",
      facilityGroupIds: "4,5",
      facilitySubgroupIds: "6,7",
      housingData: "nta",
      housingRange: "past",
    });

    expect(getAppliedFilters(searchParams)).toEqual({
      managingAgency: "BPL",
      agencyBudget: "HN",
      commitmentsTotalMin: "10000.00",
      commitmentsTotalMax: "100000000000.00",
      cbbrPolicyAreaId: 2,
      cbbrNeedGroupId: 6,
      cbbrAgencyInitials: "ACS",
      cbbrAgencyCategoryResponseIds: [1, 2],
      facilityTypes: ["Public", "Not specified"],
      facilityOversightAgency: "DPR",
      facilityJurisdictions: ["City"],
      facilityCategoryIds: [3],
      facilityGroupIds: [4, 5],
      facilitySubgroupIds: [6, 7],
      housingData: "nta",
      housingRange: "past",
    });
  });

  it("uses the housing growth defaults when the URL has unknown values", () => {
    const { housingData, housingRange } = getAppliedFilters(
      new URLSearchParams("housingData=zip&housingRange=future"),
    );

    expect(housingData).toBe(DEFAULT_HOUSING_DATA);
    expect(housingRange).toBe(DEFAULT_HOUSING_RANGE);
  });

  it("returns an empty list when no option is selected", () => {
    const { facilityTypes } = getAppliedFilters(
      new URLSearchParams("facilityTypes="),
    );

    expect(facilityTypes).toEqual([]);
  });
});

describe("useAppliedFilters", () => {
  const Filters = () => {
    const [, setSearchParams] = useSearchParams();
    const { facilityTypes } = useAppliedFilters();
    return (
      <button onClick={() => setSearchParams({ facilityTypes: "Non-public" })}>
        {facilityTypes?.join()}
      </button>
    );
  };

  const renderFilters = async (loader: LoaderFunction) => {
    const Stub = createRoutesStub([
      { path: "/", Component: Filters, loader, HydrateFallback: () => null },
    ]);
    render(<Stub initialEntries={["/?facilityTypes=Public"]} />);
    return screen.findByRole("button", { name: "Public" });
  };

  it("follows the URL", async () => {
    const button = await renderFilters(() => null);

    await userEvent.click(button);

    expect(button).toHaveTextContent("Non-public");
  });

  it("does not wait for the loaders to finish", async () => {
    const loader = vi
      .fn<LoaderFunction>()
      .mockResolvedValueOnce(null)
      .mockReturnValue(new Promise(() => null));
    const button = await renderFilters(loader);

    await userEvent.click(button);

    expect(button).toHaveTextContent("Non-public");
  });
});

describe("updateSelectedCheckboxOptions", () => {
  const options = ["City", "State", "Federal"];

  it("unselects one option when the filter is not applied", () => {
    expect(updateSelectedCheckboxOptions(null, "City", options)).toEqual([
      "State",
      "Federal",
    ]);
  });

  it("returns an empty list when the last option is unselected", () => {
    expect(updateSelectedCheckboxOptions(["City"], "City", options)).toEqual(
      [],
    );
  });

  it("returns null when every option is selected", () => {
    expect(
      updateSelectedCheckboxOptions(["City", "State"], "Federal", options),
    ).toBeNull();
  });
});
