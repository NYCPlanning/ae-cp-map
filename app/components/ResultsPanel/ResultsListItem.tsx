import { Card } from "@nycplanning/streetscape";
import { Link, useOutletContext } from "react-router";
import type { To } from "react-router";
import type { ReactNode } from "react";

type ResultsListItemContext = {
  hoveredOverItem: string | null;
  setHoveredOverItem: (value: string | null) => void;
};

type ResultsListItemProps = {
  children: ReactNode;
  itemId: string;
  onClick: () => void;
  to: To;
};

export function ResultsListItem({
  children,
  itemId,
  onClick,
  to,
}: ResultsListItemProps) {
  const { hoveredOverItem, setHoveredOverItem } =
    useOutletContext<ResultsListItemContext>();

  return (
    <Card
      as={Link}
      to={to}
      backgroundColor={itemId === hoveredOverItem ? "gray.100" : "gray.50"}
      variant={"calm"}
      direction={"row"}
      width={"100%"}
      justifyContent={"space-between"}
      color="inherit"
      textDecoration="none"
      _hover={{
        cursor: "pointer",
        backgroundColor: "gray.100",
      }}
      onMouseOver={() => {
        setHoveredOverItem(itemId);
      }}
      onMouseLeave={() => {
        setHoveredOverItem(null);
      }}
      onClick={onClick}
    >
      {children}
    </Card>
  );
}
