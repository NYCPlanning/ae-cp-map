import {
  CardBody,
  ClipboardCheckIcon,
  Flex,
  Heading,
  ListItem,
  Text,
  Tooltip,
  UnorderedList,
} from "@nycplanning/streetscape";
import { Tag } from "@chakra-ui/react";
import { useSearchParams } from "react-router";
import { FacilityListItemSkeleton } from "~/components/Skeletons/FacilityListItemSkeleton";
import { NoResultsWarning } from "~/components/NoResultsWarning";
import type { Agency, FacilityPage } from "~/gen";
import { FACILITY_CATEGORY_ID_COLORS } from "~/utils/constants";
import { env } from "~/utils/env";
import { analytics } from "~/utils/analytics";
import { ResultsListItem } from "./ResultsListItem";

const { stateOfGoodRepair } = env;

type FacilitiesResultsProps = {
  agencies: Agency[];
  facilities: FacilityPage["facilities"];
  isNavigating: boolean;
};

export function FacilitiesResults({
  agencies,
  facilities,
  isNavigating,
}: FacilitiesResultsProps) {
  const [searchParams] = useSearchParams();

  return facilities.length === 0 ? (
    <NoResultsWarning />
  ) : (
    <UnorderedList
      listStyleType="none"
      padding={0}
      margin={0}
      width="100%"
      display="flex"
      flexDirection="column"
      gap={2}
    >
      {facilities.map((facility, index) => {
        if (isNavigating)
          return (
            <ListItem key={`facility${index}`} width="100%">
              <FacilityListItemSkeleton />
            </ListItem>
          );
        return (
          <ListItem key={facility.id} width="100%">
            <ResultsListItem
              itemId={facility.id}
              to={{
                search: `?${searchParams.toString()}`,
                pathname: `/facilities/${facility.id}`,
              }}
              onClick={() => {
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
                  <Heading as="h3" fontSize={"sm"} fontWeight={"bold"}>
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
              {stateOfGoodRepair === "ON" && facility.hasFcsData ? (
                <Tooltip
                  offset={[-40, 10]}
                  hasArrow
                  placement="top"
                  maxWidth={"320px"}
                  textAlign={"center"}
                  label="Facility Condition Score is available. This facility has been assessed and graded to reflect physical condition."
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
            </ResultsListItem>
          </ListItem>
        );
      })}
    </UnorderedList>
  );
}
