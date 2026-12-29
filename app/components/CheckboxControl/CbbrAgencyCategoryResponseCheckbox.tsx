import { FilterCheckboxGroup } from "./FilterCheckboxGroup";
import {
  CommunityBoardBudgetRequestAgencyCategoryResponseId,
  QueryParams,
} from "../../utils/types";
import { FilterCheckbox } from ".";
import { useStore } from "~/store";

export interface CommunityBoardBudgetRequestAgencyCategoryResponseProps {
  onCheckedChange: (
    value: CommunityBoardBudgetRequestAgencyCategoryResponseId,
  ) => void;
  dismissWelcomeAndUpdateSearchParams: (
    newPath: string,
    changes: QueryParams,
  ) => void;
}

export function CbbrAgencyCategoryResponseCheckbox({
  onCheckedChange = () => null,
  dismissWelcomeAndUpdateSearchParams,
}: CommunityBoardBudgetRequestAgencyCategoryResponseProps) {
  const cbbrAgencyCategoryResponseCheckboxes = useStore(
    (state) => state.cbbrAgencyCategoryResponseCheckboxes,
  );
  const selectedCount = cbbrAgencyCategoryResponseCheckboxes.filter(
    (c) => c.checked === true,
  ).length;
  const isEverySelected =
    selectedCount === cbbrAgencyCategoryResponseCheckboxes.length;
  const updateAllCbbrAgencyCategoryResponseCheckboxesByValue = useStore(
    (state) => state.updateAllCbbrAgencyCategoryResponseCheckboxesByValue,
  );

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
        isChecked={selectedCount > 0}
        isIndeterminate={
          selectedCount > 0 &&
          selectedCount !== cbbrAgencyCategoryResponseCheckboxes.length
        }
        onCheckedChange={() => {
          updateAllCbbrAgencyCategoryResponseCheckboxesByValue(
            !isEverySelected,
          );
          dismissWelcomeAndUpdateSearchParams(
            "/community-board-budget-requests",
            {
              // Unselect everything if everything is selected, or else select everything
              cbbrAgencyCategoryResponseIds: isEverySelected ? [] : null,
            },
          );
        }}
      />
      {cbbrAgencyCategoryResponseCheckboxes.map((cbbrACR) => {
        return (
          <FilterCheckbox
            key={cbbrACR.id}
            checkboxValue={cbbrACR.id}
            checkboxLabel={cbbrACR.description.replace(".", "")}
            isChecked={cbbrACR.checked}
            onCheckedChange={(value) => {
              onCheckedChange(String(value));
            }}
            indentLevel={1}
          />
        );
      })}
    </FilterCheckboxGroup>
  );
}
