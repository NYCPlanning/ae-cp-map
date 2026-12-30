import { Box } from "@nycplanning/streetscape";

export function NorthArrow({ bearing = 0 }: { bearing?: number }) {
  return (
    <Box
      role="img"
      aria-label="North arrow"
      backgroundColor="whiteAlpha.800"
      borderRadius="full"
      padding={1}
    >
      <svg
        width="32"
        height="40"
        viewBox="0 0 32 40"
        aria-hidden
        style={{ display: "block", transform: `rotate(${-bearing}deg)` }}
      >
        <text
          x="16"
          y="11"
          textAnchor="middle"
          fontFamily="Helvetica Neue, Arial, sans-serif"
          fontSize="13"
          fontWeight="700"
          fill="#2D3748"
        >
          N
        </text>
        <path d="M16 14 L25 38 L16 32 L7 38 Z" fill="#2D3748" />
      </svg>
    </Box>
  );
}
