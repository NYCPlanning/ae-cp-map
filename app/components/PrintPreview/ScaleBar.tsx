import type { MapViewState } from "@deck.gl/core";
import { Box, Text } from "@nycplanning/streetscape";
import { getScaleBar } from "~/utils/print-map";

const MAX_WIDTH = 160;

export function ScaleBar({ viewState }: { viewState: MapViewState }) {
  const { width, label } = getScaleBar(viewState, MAX_WIDTH);

  return (
    <Box
      role="img"
      aria-label={`Scale bar: ${label}`}
      backgroundColor="whiteAlpha.800"
      paddingX={2}
      paddingY={1}
    >
      <Text fontSize="xs" lineHeight="short" textAlign="center">
        {label}
      </Text>
      <Box
        boxSizing="border-box"
        height="6px"
        border="2px solid"
        borderColor="gray.700"
        borderTop="none"
        style={{ width }}
      />
    </Box>
  );
}
