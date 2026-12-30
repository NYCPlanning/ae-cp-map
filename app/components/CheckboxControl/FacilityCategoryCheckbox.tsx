import { FilterCheckbox } from ".";
import type { FacilityCategory } from "~/gen";
import { getCategorySubgroupIds } from "~/utils/facility-categories";
import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Flex,
  HStack,
  InfoIcon,
  Tooltip,
} from "@nycplanning/streetscape";
import { useDismissWelcomeAndUpdateSearchParams } from "~/utils/utils";
import { useStore } from "~/store";
import { FacilityGroupCheckbox } from "./FacilityGroupCheckbox";
import { FACILITY_CATEGORY_ID_COLORS } from "~/utils/constants";

/** What is checked. The same for every level of the menu. */
export interface FacilityCategorySelection {
  selectedSubgroupIds: number[];
}

export interface FacilityCategoryCheckboxProps
  extends FacilityCategorySelection {
  category: FacilityCategory;
}

export function FacilityCategoryCheckbox({
  category,
  selectedSubgroupIds,
}: FacilityCategoryCheckboxProps) {
  const { updateFacilityCategoryCheckboxById } = useStore((state) => state);

  const dismissWelcomeAndUpdateSearchParams =
    useDismissWelcomeAndUpdateSearchParams();
  const subgroupIds = getCategorySubgroupIds(category);
  const isCategoryChecked = subgroupIds.some((id) =>
    selectedSubgroupIds.includes(id),
  );
  const isCategoryIndeterminate =
    isCategoryChecked &&
    subgroupIds.some((id) => !selectedSubgroupIds.includes(id));

  return (
    <Accordion allowToggle width={"100%"} fontSize="xs" marginBottom={1}>
      <AccordionItem
        border={"1px solid"}
        borderColor={FACILITY_CATEGORY_ID_COLORS.get(category.id)}
        borderRadius={2}
        bg={`${FACILITY_CATEGORY_ID_COLORS.get(category.id)}1A`}
        p={0}
      >
        {() => (
          <>
            <AccordionButton
              p={2}
              _hover={{
                backgroundColor: `${FACILITY_CATEGORY_ID_COLORS.get(category.id)}26`,
              }}
              width={"100%"}
              justifyContent={"space-between"}
              color={"gray.600"}
              alignItems={"flex-start"}
            >
              <FilterCheckbox
                key={`facility-category-${category.id}`}
                checkboxValue={category.id}
                checkboxLabel={category.shortName || ""}
                isChecked={isCategoryChecked}
                isIndeterminate={isCategoryIndeterminate}
                onCheckedChange={() => {
                  updateFacilityCategoryCheckboxById({
                    checkboxId: category.id,
                    dismissWelcomeAndUpdateSearchParams,
                  });
                }}
              />
              <HStack gap={1}>
                <Flex
                  marginX={1}
                  marginY={1.5}
                  w={2}
                  h={2}
                  bg={FACILITY_CATEGORY_ID_COLORS.get(category.id)}
                  borderRadius={"2px"}
                />
                {category.description !== null && (
                  <Tooltip label={category.description} maxW={"240px"}>
                    <InfoIcon />
                  </Tooltip>
                )}
                <AccordionIcon />
              </HStack>
            </AccordionButton>
            <AccordionPanel padding={0} flexDirection={"column"}>
              {category.groups.map((group) => (
                <FacilityGroupCheckbox
                  key={`group-${group.id}`}
                  group={group}
                  selectedSubgroupIds={selectedSubgroupIds}
                  bgColor={FACILITY_CATEGORY_ID_COLORS.get(category.id)}
                />
              ))}
            </AccordionPanel>
          </>
        )}
      </AccordionItem>
    </Accordion>
  );
}
