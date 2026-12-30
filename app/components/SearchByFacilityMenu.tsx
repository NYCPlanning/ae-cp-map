import {
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Text,
} from "@nycplanning/streetscape";
import { useDismissWelcomeAndUpdateSearchParams } from "../utils/utils";
import { FacilityJurisdiction, FacilityJurisdictions } from "../utils/types";
import { useAppliedFilters } from "../utils/applied-filters";
import { ClearFilterBtn } from "./ClearFilter";
import { OversightAgencyDropdown } from "./DropdownControl";
import {
  FacilityJurisdictionCheckbox,
  FacilityTypeCheckbox,
  FacilityCategoryCheckboxMenu,
} from "./CheckboxControl";
import { useStore } from "~/store";
import { Agency } from "~/gen";

export interface SearchByFacilityMenuProps {
  onClear: () => void;
  updateFiltersAccordion: () => void;
  facilityAgencies: Array<Agency> | null;
  isLayerVisible: boolean;
}

export const SearchByFacilityMenu = ({
  onClear,
  updateFiltersAccordion,
  facilityAgencies,
  isLayerVisible,
}: SearchByFacilityMenuProps) => {
  const dismissWelcomeAndUpdateSearchParams =
    useDismissWelcomeAndUpdateSearchParams();

  const { facilityTypes, facilityOversightAgency } = useAppliedFilters();

  const facilityJurisdictionIds = useStore(
    (state) => state.facilityJurisdictionCheckboxes,
  )
    .filter((fj) => fj.checked === true)
    .map((fj) => fj.name);
  const { updateFacilityJurisdictionCheckboxById, facilitySubgroupCheckboxes } =
    useStore((state) => state);

  const appliedFilters: number[] = [
    facilityTypes?.length ?? 0,
    facilityOversightAgency !== null ? 1 : 0,
    facilityJurisdictionIds !== null && facilityJurisdictionIds.length < 5
      ? facilityJurisdictionIds.length
      : 0,
    facilitySubgroupCheckboxes.some((c) => c.checked) &&
    facilitySubgroupCheckboxes.some((c) => !c.checked)
      ? 1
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
        aria-label={`Facilities filters (${appliedFilterCount} applied)`}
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
          ariaLabel="Reset all Facilities filters"
        />
        <FacilityJurisdictionCheckbox
          onCheckedChange={(value: FacilityJurisdiction | null) => {
            if (value === null)
              throw new Error("Unexpected null for facility type id");
            let nextValue: FacilityJurisdictions;
            if (facilityJurisdictionIds === null) {
              nextValue = [value];
            } else if (facilityJurisdictionIds.includes(value)) {
              const removedValue = facilityJurisdictionIds.filter(
                (item) => item !== value,
              );
              nextValue = removedValue.length === 0 ? null : removedValue;
            } else {
              nextValue = facilityJurisdictionIds.concat([value]);
            }
            updateFacilityJurisdictionCheckboxById(value);
            dismissWelcomeAndUpdateSearchParams("/facilities", {
              facilityJurisdictions:
                nextValue === null || nextValue.length === 5 ? null : nextValue,
            });
          }}
        />
        <FacilityTypeCheckbox
          selected={facilityTypes}
          onSelectedChange={(selected) => {
            dismissWelcomeAndUpdateSearchParams("/facilities", {
              facilityTypes: selected,
            });
          }}
        />
        <OversightAgencyDropdown
          agencies={facilityAgencies}
          selectValue={facilityOversightAgency}
          onSelectValueChange={(value) => {
            dismissWelcomeAndUpdateSearchParams("/facilities", {
              facilityOversightAgency: value,
            });
          }}
        />
        <FacilityCategoryCheckboxMenu />
      </AccordionPanel>
    </AccordionItem>
  );
};
