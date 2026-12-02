import { Card } from "@nycplanning/streetscape";
import { useOutletContext } from "react-router";
import type { ReactNode } from "react";

type ResultsListItemContext = {
  hoveredOverItem: string | null;
  setHoveredOverItem: (value: string | null) => void;
};

type ResultsListItemProps = {
  children: ReactNode;
  itemId: string;
  onClick: () => void;
};

export function ResultsListItem({
  children,
  itemId,
  onClick,
}: ResultsListItemProps) {
  const { hoveredOverItem, setHoveredOverItem } =
    useOutletContext<ResultsListItemContext>();

  return (
    <Card
      backgroundColor={itemId === hoveredOverItem ? "gray.100" : "gray.50"}
      variant={"calm"}
      direction={"row"}
      width={"100%"}
      justifyContent={"space-between"}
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
