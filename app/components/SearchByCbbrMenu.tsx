import {
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Text,
} from "@nycplanning/streetscape";
import {
  updateSelectedCheckboxOptions,
  useAppliedFilters,
} from "../utils/applied-filters";
import { useDismissWelcomeAndUpdateSearchParams } from "../utils/utils";
import {
  Agency,
  CommunityBoardBudgetRequestAgencyCategoryResponse,
  CommunityBoardBudgetRequestNeedGroup,
  CommunityBoardBudgetRequestPolicyArea,
} from "../gen";
import { ClearFilterBtn } from "./ClearFilter";
import {
  CommunityBoardBudgetRequestPolicyAreaDropdown,
  CommunityBoardBudgetRequestNeedGroupDropdown,
  CommunityBoardBudgetRequestAgencyDropdown,
} from "./DropdownControl";
import { CbbrAgencyCategoryResponseCheckbox } from "./CheckboxControl";
import { useStore } from "~/store";

export interface SearchByCbbrMenuProps {
  cbbrPolicyAreas: Array<CommunityBoardBudgetRequestPolicyArea> | null;
  cbbrNeedGroups: Array<CommunityBoardBudgetRequestNeedGroup> | null;
  cbbrAgencies: Array<Agency> | null;
  cbbrAgencyCategoryResponses: Array<CommunityBoardBudgetRequestAgencyCategoryResponse>;
  onClear: () => void;
  updateFiltersAccordion: () => void;
  isLayerVisible: boolean;
}

export const SearchByCbbrMenu = ({
  cbbrPolicyAreas,
  cbbrNeedGroups,
  cbbrAgencies,
  cbbrAgencyCategoryResponses,
  onClear,
  updateFiltersAccordion,
  isLayerVisible,
}: SearchByCbbrMenuProps) => {
  const dismissWelcomeAndUpdateSearchParams =
    useDismissWelcomeAndUpdateSearchParams();
  const { cbbrPolicyAreaId, cbbrNeedGroupId, cbbrAgencyInitials } =
    useAppliedFilters();
  const cbbrAgencyCategoryResponseIds = useStore(
    (state) => state.cbbrAgencyCategoryResponseCheckboxes,
  )
    .filter((cb) => cb.checked === true)
    .map((cb) => cb.id);
  const updateCbbrAgencyCategoryResponseCheckboxById = useStore(
    (state) => state.updateCbbrAgencyCategoryResponseCheckboxById,
  );

  const appliedFilters: number[] = [
    cbbrPolicyAreaId !== null ? 1 : 0,
    cbbrNeedGroupId !== null ? 1 : 0,
    cbbrAgencyInitials !== null ? 1 : 0,
    cbbrAgencyCategoryResponseIds !== null &&
    cbbrAgencyCategoryResponses !== null &&
    cbbrAgencyCategoryResponseIds.length < cbbrAgencyCategoryResponses.length
      ? cbbrAgencyCategoryResponseIds.length
      : 0,
  ];
  const appliedFilterCount = appliedFilters.reduce(
    (acc, curr) => acc + curr,
    0,
  );

  return (
    <AccordionItem
      hidden={!isLayerVisible}
      fontFamily="body"
      color="primary.600"
      backgroundColor="gray.50"
      borderStyle="solid"
      borderRadius={"sm"}
      borderWidth={"1px"}
      marginTop={2}
      marginX={0}
    >
      <AccordionButton
        aria-label={`Community Board Capital Budget Requests filters (${appliedFilterCount} applied)`}
        paddingY={0}
        paddingX={3}
        onClick={updateFiltersAccordion}
      >
        <Text
          as="span"
          flex="1"
          textAlign="left"
          fontSize="xs"
          fontWeight="bold"
          lineHeight="32px"
          paddingBottom={0}
        >
          {`Filters (${appliedFilterCount})`}
        </Text>
        <AccordionIcon />
      </AccordionButton>
      <AccordionPanel
        paddingTop={0}
        paddingX={3}
        paddingBottom={6}
        display={"flex"}
        flexDirection={"column"}
      >
        <ClearFilterBtn
          onClear={onClear}
          buttonLabel="Reset All"
          ariaLabel="Reset all Community Board Capital Budget Requests filters"
        />
        <CommunityBoardBudgetRequestPolicyAreaDropdown
          selectValue={cbbrPolicyAreaId?.toString() ?? null}
          cbbrPolicyAreas={cbbrPolicyAreas}
          onSelectValueChange={(value) => {
            dismissWelcomeAndUpdateSearchParams(
              "/community-board-budget-requests",
              { cbbrPolicyAreaId: value },
            );
          }}
        />
        <CommunityBoardBudgetRequestNeedGroupDropdown
          selectValue={cbbrNeedGroupId?.toString() ?? null}
          cbbrNeedGroups={cbbrNeedGroups}
          onSelectValueChange={(value) => {
            dismissWelcomeAndUpdateSearchParams(
              "/community-board-budget-requests",
              { cbbrNeedGroupId: value },
            );
          }}
        />
        <CommunityBoardBudgetRequestAgencyDropdown
          selectValue={cbbrAgencyInitials}
          cbbrAgencies={cbbrAgencies}
          onSelectValueChange={(value) => {
            dismissWelcomeAndUpdateSearchParams(
              "/community-board-budget-requests",
              { cbbrAgencyInitials: value },
            );
          }}
        />
        <CbbrAgencyCategoryResponseCheckbox
          onCheckedChange={(value) => {
            if (value === null)
              throw new Error(
                "Unexpected null for agency category response id",
              );
            const id = parseInt(value);
            updateCbbrAgencyCategoryResponseCheckboxById(id);
            dismissWelcomeAndUpdateSearchParams(
              "/community-board-budget-requests",
              {
                cbbrAgencyCategoryResponseIds: updateSelectedCheckboxOptions(
                  cbbrAgencyCategoryResponseIds,
                  id,
                  cbbrAgencyCategoryResponses.map(({ id }) => id),
                ),
              },
            );
          }}
          dismissWelcomeAndUpdateSearchParams={
            dismissWelcomeAndUpdateSearchParams
          }
        />
      </AccordionPanel>
    </AccordionItem>
  );
};
