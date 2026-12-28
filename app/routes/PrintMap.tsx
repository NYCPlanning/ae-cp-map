import { Grid, GridItem, Heading } from "@nycplanning/streetscape";

export { loader } from "./PrintMap.loader";

export default function PrintMap() {
  return (
    <Grid
      as="main"
      gridColumn="1 / -1"
      gridRow="header-end / -1"
      templateColumns={{ base: "1fr", lg: "20rem 1fr" }}
      minHeight={0}
      className={"printPage"}
    >
      <GridItem
        borderRight={{ lg: "1px solid" }}
        borderColor={{ lg: "gray.200" }}
        p={4}
        overflowY="auto"
      >
        <Heading as="h1" fontSize="xl" fontWeight="bold">
          Capital Planning Data
        </Heading>
      </GridItem>
      <GridItem
        display={{ base: "none", lg: "block" }}
        backgroundColor="gray.100"
      />
    </Grid>
  );
}
