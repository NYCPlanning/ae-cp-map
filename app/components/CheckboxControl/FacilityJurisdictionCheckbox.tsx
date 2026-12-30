import { updateSelectedCheckboxOptions } from "~/utils/applied-filters";
import { FACILITY_JURISDICTIONS } from "~/utils/constants";
import type { FacilityJurisdiction } from "~/utils/types";
import { FilterCheckbox } from ".";
import { FilterCheckboxGroup } from "./FilterCheckboxGroup";

export interface FacilityJurisdictionCheckboxProps {
  /** Null means that the filter is not applied, so every option is checked */
  selected: FacilityJurisdiction[] | null;
  onSelectedChange: (selected: FacilityJurisdiction[] | null) => void;
}

export function FacilityJurisdictionCheckbox({
  selected,
  onSelectedChange,
}: FacilityJurisdictionCheckboxProps) {
  return (
    <FilterCheckboxGroup
      formId="facilityJurisdiction"
      formLabel="Facility Jurisdiction"
      fontWeight="700"
      marginBottom={4}
      fontSize={"xs"}
      tooltip={"The government level that oversees the facility."}
    >
      {FACILITY_JURISDICTIONS.map((option) => (
        <FilterCheckbox
          key={option}
          checkboxValue={option}
          checkboxLabel={option}
          isChecked={selected === null || selected.includes(option)}
          onCheckedChange={() =>
            onSelectedChange(
              updateSelectedCheckboxOptions(
                selected,
                option,
                FACILITY_JURISDICTIONS,
              ),
            )
          }
        />
      ))}
    </FilterCheckboxGroup>
  );
}
