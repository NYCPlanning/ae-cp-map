import {
  Card,
  CardBody,
  ClipboardCheckIcon,
  Flex,
  Heading,
  Text,
  Tooltip,
  VStack,
} from "@nycplanning/streetscape";
import { Tag } from "@chakra-ui/react";
import { useNavigate, useSearchParams } from "react-router";
import { FacilityListItemSkeleton } from "~/components/Skeletons/FacilityListItemSkeleton";
import { NoResultsWarning } from "~/components/NoResultsWarning";
import type { Agency, FacilityPage } from "~/gen";
import { FACILITY_CATEGORY_ID_COLORS } from "~/utils/constants";
import { env } from "~/utils/env";
import { analytics } from "~/utils/analytics";

const { stateOfGoodRepair } = env;

type FacilitiesResultsProps = {
  agencies: Agency[];
  facilities: FacilityPage["facilities"];
  hoveredOverItem: string;
  isNavigating: boolean;
  setHoveredOverItem: (value: string | null) => void;
};

export function FacilitiesResults({
  agencies,
  facilities,
  hoveredOverItem,
  isNavigating,
  setHoveredOverItem,
}: FacilitiesResultsProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  return (
    <VStack align={"start"}>
      {facilities.length === 0 ? (
        <NoResultsWarning />
      ) : (
        facilities.map((facility, index) => {
          if (isNavigating)
            return <FacilityListItemSkeleton key={`facility${index}`} />;
          return (
            <Card
              key={facility.id}
              backgroundColor={
                facility.id === hoveredOverItem ? "gray.100" : "gray.50"
              }
              variant={"calm"}
              direction={"row"}
              width={"100%"}
              justifyContent={"space-between"}
              _hover={{
                cursor: "pointer",
                backgroundColor: "gray.100",
              }}
              onMouseOver={() => {
                setHoveredOverItem(`${facility.id}`);
              }}
              onMouseLeave={() => {
                setHoveredOverItem(null);
              }}
              onClick={() => {
                navigate({
                  search: `?${searchParams.toString()}`,
                  pathname: `facilities/${facility.id}`,
                });
                analytics({
                  category: "Facilities",
                  action: "Click",
                  pathname: `facilities/${facility.id}`,
                });
              }}
            >
              <Flex direction={"row"}>
                <Flex
                  marginX={1}
                  marginY={1.5}
                  w={2}
                  h={2}
                  bg={FACILITY_CATEGORY_ID_COLORS.get(
                    facility.categoryId ? facility.categoryId : 1,
                  )}
                  borderRadius={"2px"}
                />
                <CardBody marginLeft={5} marginRight={6}>
                  <Heading fontSize={"sm"} fontWeight={"bold"}>
                    {facility.name}
                  </Heading>
                  <Text fontSize={"xs"}>
                    {
                      agencies.find(
                        (agency) =>
                          agency.initials === facility.oversightAgencyInitials,
                      )?.name
                    }
                  </Text>
                </CardBody>
              </Flex>
              {stateOfGoodRepair === "ON" && facility.hasSogrData ? (
                <Tooltip
                  offset={[-40, 10]}
                  hasArrow
                  placement="top"
                  maxWidth={"15rem"}
                  label="State of Good Repair (SGR) score is available. This facility has been assessed and graded to reflect physical condition."
                >
                  <Tag
                    backgroundColor={"cherrybl.50"}
                    textColor={"cherrybl.800"}
                    variant={"gradeA"}
                    size={"gradesDescription"}
                  >
                    <ClipboardCheckIcon boxSize={3} marginRight={1} />
                    Graded
                  </Tag>
                </Tooltip>
              ) : null}
            </Card>
          );
        })
      )}
    </VStack>
  );
}
