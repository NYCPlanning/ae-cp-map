import {
  Card,
  CardBody,
  ChevronRightIcon,
  DarkableIconProps,
  Flex,
  Heading,
  Icon,
  Text,
  VStack,
} from "@nycplanning/streetscape";
import { useNavigate, useSearchParams } from "react-router";
import { CommunityBoardBudgetRequestListItemSkeleton } from "~/components/Skeletons";
import { NoResultsWarning } from "~/components/NoResultsWarning";
import type { CommunityBoardBudgetRequestPage } from "~/gen";
import { analytics } from "~/utils/analytics";

type BudgetRequestsResultsProps = {
  budgetRequests: CommunityBoardBudgetRequestPage["communityBoardBudgetRequests"];
  hoveredOverItem: string;
  isNavigating: boolean;
  policyAreaIcons: Record<number, (props: DarkableIconProps) => JSX.Element>;
  setHoveredOverItem: (value: string | null) => void;
};

export function BudgetRequestsResults({
  budgetRequests,
  hoveredOverItem,
  isNavigating,
  policyAreaIcons,
  setHoveredOverItem,
}: BudgetRequestsResultsProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  return (
    <VStack align={"start"}>
      {budgetRequests.length === 0 ? (
        <NoResultsWarning />
      ) : (
        budgetRequests.map((budgetRequest, index) => {
          if (isNavigating)
            return (
              <CommunityBoardBudgetRequestListItemSkeleton
                key={`cbbr${index}`}
              />
            );

          const PolicyAreaIcon =
            budgetRequest.cbbrPolicyAreaId in policyAreaIcons
              ? policyAreaIcons[budgetRequest.cbbrPolicyAreaId]
              : Icon;
          return (
            <Card
              key={budgetRequest.id}
              backgroundColor={
                budgetRequest.id === hoveredOverItem ? "gray.100" : "gray.50"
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
                setHoveredOverItem(`${budgetRequest.id}`);
              }}
              onMouseLeave={() => {
                setHoveredOverItem(null);
              }}
              onClick={() => {
                navigate({
                  search: `?${searchParams.toString()}`,
                  pathname: `community-board-budget-requests/${budgetRequest.id}`,
                });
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
                  <Heading fontSize={"sm"} fontWeight={"bold"}>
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
            </Card>
          );
        })
      )}
    </VStack>
  );
}
