import type { MapViewState } from "@deck.gl/core";
import { Box, Flex } from "@nycplanning/streetscape";
import type { ReactNode } from "react";
import {
  PAPER_HEIGHT,
  PAPER_MARGIN,
  PAPER_SIDEBAR_WIDTH,
  PAPER_WIDTH,
} from "~/utils/print-map";
import { NorthArrow } from "./NorthArrow";
import { ScaleBar } from "./ScaleBar";

export function PrintPreview({
  viewState,
  sidebar,
  children,
}: {
  viewState: MapViewState;
  /** Content for the paper's sidebar, such as the title and legend */
  sidebar?: ReactNode;
  /** The map */
  children: ReactNode;
}) {
  return (
    <Flex
      as="section"
      aria-label="Print preview"
      flex="none"
      boxSizing="border-box"
      width={`${PAPER_WIDTH}px`}
      height={`${PAPER_HEIGHT}px`}
      padding={`${PAPER_MARGIN}px`}
      backgroundColor="white"
      boxShadow="md"
      className={"printPaper"}
    >
      <Box
        flex="none"
        width={`${PAPER_SIDEBAR_WIDTH}px`}
        overflow="hidden"
        className={"printSidebar"}
      >
        {sidebar}
      </Box>
      <Box
        flex="1"
        minWidth={0}
        position="relative"
        overflow="hidden"
        className={"printMap"}
      >
        {children}
        <Box position="absolute" top={3} right={3}>
          <NorthArrow bearing={viewState.bearing} />
        </Box>
        <Box position="absolute" bottom={3} left={3}>
          <ScaleBar viewState={viewState} />
        </Box>
      </Box>
    </Flex>
  );
}
