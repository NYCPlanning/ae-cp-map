import type { CommunityBoardBudgetRequestAgencyCategoryResponse } from "~/gen";
import { toggleFilterOption } from "~/utils/applied-filters";
import { FilterCheckbox } from ".";
import { FilterCheckboxGroup } from "./FilterCheckboxGroup";

export interface CbbrAgencyCategoryResponseCheckboxProps {
  cbbrAgencyCategoryResponses: CommunityBoardBudgetRequestAgencyCategoryResponse[];
  /** Null means that the filter is not applied, so every response is checked */
  selectedIds: number[] | null;
  onSelectedIdsChange: (selectedIds: number[] | null) => void;
}

export function CbbrAgencyCategoryResponseCheckbox({
  cbbrAgencyCategoryResponses,
  selectedIds,
  onSelectedIdsChange,
}: CbbrAgencyCategoryResponseCheckboxProps) {
  const isEveryIdSelected = selectedIds === null;
  const allIds = cbbrAgencyCategoryResponses.map(({ id }) => id);

  return (
    <FilterCheckboxGroup
      formId="agencyCatergoryResponse"
      formLabel="Agency Response"
      fontWeight="700"
      marginBottom={2}
      fontSize={"xs"}
    >
      <FilterCheckbox
        key={"all"}
        checkboxValue={"all"}
        checkboxLabel={"Select All"}
        isChecked={isEveryIdSelected || selectedIds.length > 0}
        isIndeterminate={!isEveryIdSelected && selectedIds.length > 0}
        onCheckedChange={() =>
          onSelectedIdsChange(isEveryIdSelected ? [] : null)
        }
      />
      {cbbrAgencyCategoryResponses.map(({ id, description }) => (
        <FilterCheckbox
          key={id}
          checkboxValue={id}
          checkboxLabel={description.replace(".", "")}
          isChecked={isEveryIdSelected || selectedIds.includes(id)}
          onCheckedChange={() =>
            onSelectedIdsChange(toggleFilterOption(selectedIds, id, allIds))
          }
          indentLevel={1}
        />
      ))}
    </FilterCheckboxGroup>
  );
}
