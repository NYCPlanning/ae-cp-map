import {
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Text,
} from "@nycplanning/streetscape";
import { useDismissWelcomeAndUpdateSearchParams } from "../utils/utils";
import { useAppliedFilters } from "../utils/applied-filters";
import { ClearFilterBtn } from "./ClearFilter";
import { OversightAgencyDropdown } from "./DropdownControl";
import {
  FacilityJurisdictionCheckbox,
  FacilityTypeCheckbox,
  FacilityCategoryCheckboxMenu,
} from "./CheckboxControl";
import { hasNoFacilityCategories } from "~/utils/facility-categories";
import { Agency, FacilityCategory } from "~/gen";

export interface SearchByFacilityMenuProps {
  onClear: () => void;
  updateFiltersAccordion: () => void;
  facilityAgencies: Array<Agency> | null;
  facilityCategoriesList: FacilityCategory[];
  isLayerVisible: boolean;
}

export const SearchByFacilityMenu = ({
  onClear,
  updateFiltersAccordion,
  facilityAgencies,
  facilityCategoriesList,
  isLayerVisible,
}: SearchByFacilityMenuProps) => {
  const dismissWelcomeAndUpdateSearchParams =
    useDismissWelcomeAndUpdateSearchParams();

  const filters = useAppliedFilters();
  const { facilityTypes, facilityOversightAgency, facilityJurisdictions } =
    filters;
  const hasCategoryFilter =
    filters.facilityCategoryIds !== null ||
    filters.facilityGroupIds !== null ||
    filters.facilitySubgroupIds !== null;

  const appliedFilters: number[] = [
    facilityTypes?.length ?? 0,
    facilityOversightAgency !== null ? 1 : 0,
    facilityJurisdictions?.length ?? 0,
    hasCategoryFilter && !hasNoFacilityCategories(filters) ? 1 : 0,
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
          selected={facilityJurisdictions}
          onSelectedChange={(selected) => {
            dismissWelcomeAndUpdateSearchParams("/facilities", {
              facilityJurisdictions: selected,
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
        <FacilityCategoryCheckboxMenu
          facilityCategoriesList={facilityCategoriesList}
        />
      </AccordionPanel>
    </AccordionItem>
  );
};
