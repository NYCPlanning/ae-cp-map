import {
  CardBody,
  ChevronRightIcon,
  DarkableIconProps,
  Flex,
  Heading,
  Icon,
  ListItem,
  Text,
  UnorderedList,
} from "@nycplanning/streetscape";
import { useSearchParams } from "react-router";
import { CommunityBoardBudgetRequestListItemSkeleton } from "~/components/Skeletons";
import { NoResultsWarning } from "~/components/NoResultsWarning";
import type { CommunityBoardBudgetRequestPage } from "~/gen";
import { analytics } from "~/utils/analytics";
import { ResultsListItem } from "./ResultsListItem";

type BudgetRequestsResultsProps = {
  budgetRequests: CommunityBoardBudgetRequestPage["communityBoardBudgetRequests"];
  isNavigating: boolean;
  policyAreaIcons: Record<number, (props: DarkableIconProps) => JSX.Element>;
};

export function BudgetRequestsResults({
  budgetRequests,
  isNavigating,
  policyAreaIcons,
}: BudgetRequestsResultsProps) {
  const [searchParams] = useSearchParams();

  return budgetRequests.length === 0 ? (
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
      {budgetRequests.map((budgetRequest, index) => {
        if (isNavigating)
          return (
            <ListItem key={`cbbr${index}`} width="100%">
              <CommunityBoardBudgetRequestListItemSkeleton />
            </ListItem>
          );

        const PolicyAreaIcon =
          budgetRequest.cbbrPolicyAreaId in policyAreaIcons
            ? policyAreaIcons[budgetRequest.cbbrPolicyAreaId]
            : Icon;
        return (
          <ListItem key={budgetRequest.id} width="100%">
            <ResultsListItem
              itemId={budgetRequest.id}
              to={{
                search: `?${searchParams.toString()}`,
                pathname: `/community-board-budget-requests/${budgetRequest.id}`,
              }}
              onClick={() => {
                analytics({
                  category: "Community Board Budget Requests",
                  action: "Click",
                  pathname: `community-board-budget-requests/${budgetRequest.id}`,
                });
              }}
            >
              <Flex direction={"row"}>
                <PolicyAreaIcon boxSize={10} />
                <CardBody marginLeft={5} marginRight={6}>
                  <Heading as="h3" fontSize={"sm"} fontWeight={"bold"}>
                    {budgetRequest.title}
                    {budgetRequest.isContinuedSupport ? "*" : ""}
                  </Heading>
                  <Text fontSize={"xs"}>
                    Communty Board {budgetRequest.communityBoardId.slice(0, 2)}{" "}
                    {budgetRequest.communityBoardId.slice(2, 4)}
                  </Text>
                </CardBody>
              </Flex>
              <ChevronRightIcon boxSize={6} marginY={"auto"} />
            </ResultsListItem>
          </ListItem>
        );
      })}
    </UnorderedList>
  );
}
