import type { CommunityBoardBudgetRequestAgencyCategoryResponse } from "~/gen";
import { updateSelectedCheckboxOptions } from "~/utils/applied-filters";
import { FilterCheckbox } from ".";
import { FilterCheckboxGroup } from "./FilterCheckboxGroup";

export interface CbbrAgencyCategoryResponseCheckboxProps {
  cbbrAgencyCategoryResponses: CommunityBoardBudgetRequestAgencyCategoryResponse[];
  /** Null checks every response, and an empty list checks none */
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
        // Unselect everything if everything is selected, or else select everything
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
            onSelectedIdsChange(
              updateSelectedCheckboxOptions(selectedIds, id, allIds),
            )
          }
          indentLevel={1}
        />
      ))}
    </FilterCheckboxGroup>
  );
}
