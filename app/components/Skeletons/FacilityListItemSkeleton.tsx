import {
  Card,
  CardBody,
  Flex,
  Icon,
  Skeleton,
  Text,
} from "@nycplanning/streetscape";

export function FacilityListItemSkeleton() {
  return (
    <Card
      variant={"calm"}
      direction={"row"}
      width={"100%"}
      justifyContent={"space-between"}
    >
      <Flex direction={"row"}>
        <Skeleton height={2} width={2} borderRadius={"35px"}>
          <Icon boxSize={2} />
        </Skeleton>
        <CardBody marginLeft={5} marginRight={6}>
          <Skeleton maxH={5} minW={"100%"}>
            <Text fontSize={"sm"} fontWeight={"bold"}>
              Sample Facility Name
            </Text>
          </Skeleton>
        </CardBody>
      </Flex>
    </Card>
  );
}
