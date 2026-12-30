import { FilterCheckbox } from ".";
import type { FacilityCategorySubgroup } from "~/gen";
import type { FacilityCategorySelection } from "./FacilityCategoryCheckbox";
import { HStack, InfoIcon, Tooltip } from "@nycplanning/streetscape";

export interface FacilitySubgroupCheckboxProps
  extends FacilityCategorySelection {
  subgroup: FacilityCategorySubgroup;
  bgColor: string | undefined;
}

export function FacilitySubgroupCheckbox({
  subgroup,
  selectedSubgroupIds,
  onSelectionChange,
  bgColor,
}: FacilitySubgroupCheckboxProps) {
  const isSubgroupChecked = selectedSubgroupIds.includes(subgroup.id);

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
        onCheckedChange={() => {
          onSelectionChange([subgroup.id], !isSubgroupChecked);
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
