import { FilterCheckbox } from ".";
import type { FacilityCategoryGroup } from "~/gen";
import {
  Accordion,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  HStack,
  InfoIcon,
  Tooltip,
} from "@nycplanning/streetscape";
import { useDismissWelcomeAndUpdateSearchParams } from "~/utils/utils";
import { useStore } from "~/store";
import { FacilitySubgroupCheckbox } from "./FacilitySubgroupCheckbox";

export interface FacilityGroupCheckboxProps {
  group: FacilityCategoryGroup;
  bgColor: string | undefined;
}

export function FacilityGroupCheckbox({
  group,
  bgColor,
}: FacilityGroupCheckboxProps) {
  const { facilitySubgroupCheckboxes, updateFacilityGroupCheckboxById } =
    useStore((state) => state);

  const dismissWelcomeAndUpdateSearchParams =
    useDismissWelcomeAndUpdateSearchParams();
  const isGroupChecked = facilitySubgroupCheckboxes.some(
    (c) => c.checked && c.facilityGroupId === group.id,
  );
  const isGroupIndeterminate =
    isGroupChecked &&
    facilitySubgroupCheckboxes.some(
      (c) => !c.checked && c.facilityGroupId === group.id,
    );

  return (
    <Accordion allowToggle width={"100%"} fontSize="xs">
      <AccordionItem p={0} border={0}>
        {() => (
          <>
            <AccordionButton
              paddingY={2}
              paddingRight={2}
              paddingLeft={5}
              _hover={{ backgroundColor: `${bgColor}26` }}
              width={"100%"}
              justifyContent={"space-between"}
              color={"gray.600"}
            >
              <FilterCheckbox
                key={`facility-category-${group.id}`}
                checkboxValue={group.id}
                checkboxLabel={group.name}
                isChecked={isGroupChecked}
                isIndeterminate={isGroupIndeterminate}
                onCheckedChange={() => {
                  updateFacilityGroupCheckboxById({
                    checkboxId: group.id,
                    dismissWelcomeAndUpdateSearchParams,
                  });
                }}
                fontSize={"xs"}
              />
              <HStack gap={1}>
                {group.description !== null && (
                  <Tooltip label={group.description} maxW={"240px"}>
                    <InfoIcon />
                  </Tooltip>
                )}
                <AccordionIcon />
              </HStack>
            </AccordionButton>
            <AccordionPanel padding={0} flexDirection={"column"}>
              {facilitySubgroupCheckboxes
                .filter((cb) => cb.facilityGroupId === group.id)
                .map((facilitySubgroupCheckbox) => (
                  <FacilitySubgroupCheckbox
                    key={`subgroup-${facilitySubgroupCheckbox.id}`}
                    facilitySubgroupCheckbox={facilitySubgroupCheckbox}
                    bgColor={bgColor}
                  />
                ))}
            </AccordionPanel>
          </>
        )}
      </AccordionItem>
    </Accordion>
  );
}
