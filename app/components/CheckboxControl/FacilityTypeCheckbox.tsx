import { updateSelectedCheckboxOptions } from "~/utils/applied-filters";
import { FACILITY_TYPES } from "~/utils/constants";
import type { FacilityType } from "~/utils/types";
import { FilterCheckbox } from ".";
import { FilterCheckboxGroup } from "./FilterCheckboxGroup";

export interface FacilityTypeCheckboxProps {
  /** Null means that the filter is not applied, so every option is checked */
  selected: FacilityType[] | null;
  onSelectedChange: (selected: FacilityType[] | null) => void;
}

export function FacilityTypeCheckbox({
  selected,
  onSelectedChange,
}: FacilityTypeCheckboxProps) {
  return (
    <FilterCheckboxGroup
      formId="facilityType"
      formLabel="Facility Type"
      fontWeight="700"
      marginBottom={4}
      fontSize={"xs"}
      tooltip={"The type of entity operating the facility."}
    >
      {FACILITY_TYPES.map((option) => (
        <FilterCheckbox
          key={option}
          checkboxValue={option}
          checkboxLabel={option}
          isChecked={selected === null || selected.includes(option)}
          onCheckedChange={() =>
            onSelectedChange(
              updateSelectedCheckboxOptions(selected, option, FACILITY_TYPES),
            )
          }
        />
      ))}
    </FilterCheckboxGroup>
  );
}
