import { Flex, Grid, GridItem, Heading } from "@nycplanning/streetscape";
import { useState } from "react";
import { useLoaderData, useOutletContext, useSearchParams } from "react-router";
import { Atlas } from "~/components/atlas.client";
import { PrintPreview } from "~/components/PrintPreview";
import type { RootContextType } from "~/root";
import { getPrintViewState } from "~/utils/print-map";
import { getMapLayers } from "~/utils/utils";
import type { loader } from "./PrintMap.loader";

export { loader } from "./PrintMap.loader";

export default function PrintMap() {
  const { viewState, hasMapPosition, clearCombobox, addressSearchSliderValue } =
    useOutletContext<RootContextType>();
  const { selectedBounds } = useLoaderData<typeof loader>();
  const [searchParams] = useSearchParams();
  const layers = getMapLayers(searchParams.get("layers"));

  // Kept separate from the main map, so the preview never moves it
  const [printViewState, setPrintViewState] = useState(() =>
    getPrintViewState({
      mainMapViewState: hasMapPosition ? viewState : null,
      selectedBounds,
    }),
  );

  return (
    <Grid
      as="main"
      gridColumn="1 / -1"
      gridRow="header-end / -1"
      templateColumns={{ base: "1fr", lg: "20rem minmax(0, 1fr)" }}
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
        minHeight={0}
        overflow="auto"
      >
        <Flex width="fit-content" minWidth="100%" padding={6}>
          <Flex margin="auto">
            <PrintPreview viewState={printViewState}>
              <Atlas
                interactive={false}
                viewState={printViewState}
                setViewState={setPrintViewState}
                showCapitalProjects={layers.includes("capitalProjects")}
                showCbbr={layers.includes("cbbr")}
                showFacilities={layers.includes("facilities")}
                hoveredOverItem={null}
                setHoveredOverItem={() => null}
                clearCombobox={clearCombobox}
                addressSearchSliderValue={addressSearchSliderValue}
              />
            </PrintPreview>
          </Flex>
        </Flex>
      </GridItem>
    </Grid>
  );
}
