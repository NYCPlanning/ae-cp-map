import {
  CardBody,
  ChevronRightIcon,
  Flex,
  Heading,
  Text,
  VStack,
} from "@nycplanning/streetscape";
import { useNavigate, useSearchParams } from "react-router";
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
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  return (
    <VStack align={"start"}>
      {capitalProjects.length === 0 ? (
        <NoResultsWarning />
      ) : (
        capitalProjects.map((capitalProject, index) => {
          if (isNavigating)
            return (
              <CapitalProjectListItemSkeleton key={`capitalproject${index}`} />
            );
          return (
            <ResultsListItem
              key={`${capitalProject.managingCode}${capitalProject.id}`}
              itemId={`${capitalProject.managingCode}${capitalProject.id}`}
              onClick={() => {
                navigate({
                  search: `?${searchParams.toString()}`,
                  pathname: `capital-projects/${capitalProject.managingCode}/${capitalProject.id}`,
                });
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
                  <Heading fontSize={"sm"} fontWeight={"bold"}>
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
          );
        })
      )}
    </VStack>
  );
}
