import {
  CardBody,
  ChevronRightIcon,
  Flex,
  Heading,
  ListItem,
  Text,
  UnorderedList,
} from "@nycplanning/streetscape";
import { useSearchParams } from "react-router";
import { CapitalProjectListItemSkeleton } from "~/components/Skeletons";
import { NoResultsWarning } from "~/components/NoResultsWarning";
import type { Agency, CapitalProject } from "~/gen";
import { analytics } from "~/utils/analytics";
import { formatFiscalYearRange } from "~/utils/utils";
import { ResultsListItem } from "./ResultsListItem";

type CapitalProjectsResultsProps = {
  agencies: Agency[];
  capitalProjects: CapitalProject[];
  isNavigating: boolean;
};

export function CapitalProjectsResults({
  agencies,
  capitalProjects,
  isNavigating,
}: CapitalProjectsResultsProps) {
  const [searchParams] = useSearchParams();

  return capitalProjects.length === 0 ? (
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
      {capitalProjects.map((capitalProject, index) => {
        const itemId = `${capitalProject.managingCode}${capitalProject.id}`;

        if (isNavigating)
          return (
            <ListItem key={`capitalproject${index}`} width="100%">
              <CapitalProjectListItemSkeleton />
            </ListItem>
          );
        return (
          <ListItem key={itemId} width="100%">
            <ResultsListItem
              itemId={itemId}
              to={{
                search: `?${searchParams.toString()}`,
                pathname: `/capital-projects/${capitalProject.managingCode}/${capitalProject.id}`,
              }}
              onClick={() => {
                analytics({
                  category: "Capital Project",
                  action: "Click",
                  name: `capital-projects/${capitalProject.managingCode}/${capitalProject.id}`,
                });
              }}
            >
              <CardBody
                marginRight={6}
                width={"100%"}
                display={"flex"}
                justifyContent={"space-between"}
              >
                <Flex direction={"column"} marginRight={2}>
                  <Heading as="h3" fontSize={"sm"} fontWeight={"bold"}>
                    {capitalProject.description}
                  </Heading>
                  <Text fontSize={"xs"}>
                    {
                      agencies.find(
                        (agency) =>
                          agency.initials === capitalProject.managingAgency,
                      )?.name
                    }
                  </Text>
                </Flex>
                <Text fontSize={"xs"} textAlign={"right"}>
                  {formatFiscalYearRange(
                    new Date(capitalProject.minDate),
                    new Date(capitalProject.maxDate),
                  )}
                </Text>
              </CardBody>
              <ChevronRightIcon boxSize={6} marginY={"auto"} />
            </ResultsListItem>
          </ListItem>
        );
      })}
    </UnorderedList>
  );
}
