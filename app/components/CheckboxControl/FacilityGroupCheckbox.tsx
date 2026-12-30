import { FilterCheckbox } from ".";
import type { FacilityCategoryGroup } from "~/gen";
import type { FacilityCategorySelection } from "./FacilityCategoryCheckbox";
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

export interface FacilityGroupCheckboxProps extends FacilityCategorySelection {
  group: FacilityCategoryGroup;
  bgColor: string | undefined;
}

export function FacilityGroupCheckbox({
  group,
  selectedSubgroupIds,
  bgColor,
}: FacilityGroupCheckboxProps) {
  const { updateFacilityGroupCheckboxById } = useStore((state) => state);

  const dismissWelcomeAndUpdateSearchParams =
    useDismissWelcomeAndUpdateSearchParams();
  const subgroupIds = group.subgroups.map(({ id }) => id);
  const isGroupChecked = subgroupIds.some((id) =>
    selectedSubgroupIds.includes(id),
  );
  const isGroupIndeterminate =
    isGroupChecked &&
    subgroupIds.some((id) => !selectedSubgroupIds.includes(id));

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
              {group.subgroups.map((subgroup) => (
                <FacilitySubgroupCheckbox
                  key={`subgroup-${subgroup.id}`}
                  subgroup={subgroup}
                  selectedSubgroupIds={selectedSubgroupIds}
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
