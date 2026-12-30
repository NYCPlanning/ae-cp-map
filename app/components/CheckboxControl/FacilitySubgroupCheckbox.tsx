import { FilterCheckbox } from ".";
import type { FacilityCategorySubgroup } from "~/gen";
import { HStack, InfoIcon, Tooltip } from "@nycplanning/streetscape";
import { useDismissWelcomeAndUpdateSearchParams } from "~/utils/utils";
import { useStore } from "~/store";

export interface FacilitySubgroupCheckboxProps {
  subgroup: FacilityCategorySubgroup;
  bgColor: string | undefined;
}

export function FacilitySubgroupCheckbox({
  subgroup,
  bgColor,
}: FacilitySubgroupCheckboxProps) {
  const { facilitySubgroupCheckboxes, updateFacilitySubgroupCheckboxById } =
    useStore((state) => state);

  const dismissWelcomeAndUpdateSearchParams =
    useDismissWelcomeAndUpdateSearchParams();
  const isSubgroupChecked = facilitySubgroupCheckboxes.some(
    (c) => c.checked && c.id === subgroup.id,
  );
  const isSubgroupIndeterminate =
    isSubgroupChecked &&
    facilitySubgroupCheckboxes.some((c) => !c.checked && c.id === subgroup.id);

  return (
    <HStack
      paddingY={2}
      paddingRight={2}
      paddingLeft={10}
      _hover={{ backgroundColor: `${bgColor}26` }}
      width={"100%"}
      justifyContent={"space-between"}
      color={"gray.600"}
    >
      <FilterCheckbox
        key={`facility-category-${subgroup.id}`}
        checkboxValue={subgroup.id}
        checkboxLabel={subgroup.name}
        isChecked={isSubgroupChecked}
        isIndeterminate={isSubgroupIndeterminate}
        onCheckedChange={() => {
          updateFacilitySubgroupCheckboxById({
            checkboxId: subgroup.id,
            dismissWelcomeAndUpdateSearchParams,
          });
        }}
        fontSize={"xs"}
      />
      <HStack gap={1}>
        {subgroup.description !== null && (
          <Tooltip label={subgroup.description} maxW={"240px"}>
            <InfoIcon h={4} w={4} />
          </Tooltip>
        )}
      </HStack>
    </HStack>
  );
}
