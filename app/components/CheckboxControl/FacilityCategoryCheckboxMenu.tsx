import { FacilityCategoryCheckbox, FilterCheckbox } from ".";
import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  FormControl,
  FormLabel,
} from "@nycplanning/streetscape";
import { useDismissWelcomeAndUpdateSearchParams } from "~/utils/utils";
import type { FacilityCategory } from "~/gen";
import { useStore } from "~/store";
import { useAppliedFilters } from "~/utils/applied-filters";
import {
  getCategorySubgroupIds,
  getSelectedSubgroupIds,
} from "~/utils/facility-categories";

export interface FacilityCategoryCheckboxMenuProps {
  facilityCategoriesList: FacilityCategory[];
}

export function FacilityCategoryCheckboxMenu({
  facilityCategoriesList,
}: FacilityCategoryCheckboxMenuProps) {
  const { updateAllFacilityCategoryCheckboxesByValue } = useStore(
    (state) => state,
  );

  const dismissWelcomeAndUpdateSearchParams =
    useDismissWelcomeAndUpdateSearchParams();
  const allSubgroupIds = facilityCategoriesList.flatMap(getCategorySubgroupIds);
  const selectedSubgroupIds = getSelectedSubgroupIds(
    facilityCategoriesList,
    useAppliedFilters(),
  );
  const isSelectAllChecked = selectedSubgroupIds.length > 0;
  const isSelectAllIndeterminate =
    isSelectAllChecked && selectedSubgroupIds.length < allSubgroupIds.length;

  return (
    <FormControl
      id={"facilityCategoriesMenu"}
      color="gray.500"
      display={"flex"}
      flexDir={"column"}
    >
      <FormLabel pb={0} fontSize={"xs"} fontWeight={"bold"} display={"flex"}>
        Facility Category
      </FormLabel>

      <Accordion allowToggle width={"100%"} fontSize="xs">
        <AccordionItem border={0} p={0}>
          {() => (
            <>
              <AccordionButton
                aria-label="Facility categories menu"
                paddingY={2}
                paddingRight={2}
                paddingLeft={0}
                _hover={{ backgroundColor: "gray.100" }}
                width={"100%"}
                justifyContent={"space-between"}
                color={"gray.600"}
                borderStyle={"none"}
                outline={"none"}
              >
                <FilterCheckbox
                  key={"facility-category-all"}
                  checkboxValue={"all"}
                  checkboxLabel={"Select All"}
                  isChecked={isSelectAllChecked}
                  isIndeterminate={isSelectAllIndeterminate}
                  onCheckedChange={() => {
                    updateAllFacilityCategoryCheckboxesByValue(
                      !isSelectAllChecked,
                    );
                    dismissWelcomeAndUpdateSearchParams("/facilities", {
                      // Unselect everything if anything is selected, or else select everything
                      facilityCategoryIds: isSelectAllChecked ? [] : null,
                      facilityGroupIds: null,
                      facilitySubgroupIds: null,
                    });
                  }}
                />
                <AccordionIcon />
              </AccordionButton>
              <AccordionPanel
                paddingY={0}
                paddingRight={2}
                paddingLeft={0}
                flexDirection={"column"}
              >
                {facilityCategoriesList.map((category) => (
                  <FacilityCategoryCheckbox
                    key={`category-${category.id}`}
                    category={category}
                    selectedSubgroupIds={selectedSubgroupIds}
                  />
                ))}
              </AccordionPanel>
            </>
          )}
        </AccordionItem>
      </Accordion>
    </FormControl>
  );
}
