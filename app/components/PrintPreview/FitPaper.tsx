import { Box, Flex } from "@nycplanning/streetscape";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { PAPER_HEIGHT, PAPER_WIDTH, getPaperScale } from "~/utils/print-map";

/**
 * Fills its parent and shrinks the paper until all of it is visible.
 *
 * The paper is scaled with a transform instead of being laid out smaller, so
 * the map covers the same area on every screen.
 */
export function FitPaper({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (ref.current === null) return;
    const observer = new ResizeObserver(([{ contentRect }]) =>
      setScale(getPaperScale(contentRect)),
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Flex
      ref={ref}
      width="100%"
      height="100%"
      alignItems={{ base: "flex-start", lg: "center" }}
      justifyContent="center"
      overflow="hidden"
    >
      <Box
        flex="none"
        style={{ width: PAPER_WIDTH * scale, height: PAPER_HEIGHT * scale }}
      >
        <Box
          width={`${PAPER_WIDTH}px`}
          transformOrigin="top left"
          style={{ transform: `scale(${scale})` }}
          data-testid="scaled-paper"
        >
          {children}
        </Box>
      </Box>
    </Flex>
  );
}
