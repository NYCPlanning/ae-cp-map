import {
  Heading,
  Accordion,
  AccordionButton,
  AccordionItem,
  AccordionPanel,
  AccordionIcon,
  Text,
  useMediaQuery,
} from "@nycplanning/streetscape";
import { useOutletContext } from "react-router";

export function ContentPanelAccordion({
  children,
  accordionHeading,
}: {
  children: React.ReactNode;
  accordionHeading: string;
}) {
  const iconShouldFlip = useMediaQuery("(max-width: 767px)")[0];

  const { isPanelOpen, setIsPanelOpen } = useOutletContext<{
    isPanelOpen: boolean;
    setIsPanelOpen: React.Dispatch<React.SetStateAction<boolean>>;
  }>();

  return (
    <Accordion
      width={"100%"}
      maxHeight={"100%"}
      padding={1}
      index={isPanelOpen ? 0 : -1}
      allowToggle
      overflowY={"scroll"}
      sx={{ scrollbarWidth: "none" }}
      onChange={(nextIndex) => {
        setIsPanelOpen(nextIndex === 0);
      }}
      className={"resultsContainer"}
    >
      <AccordionItem border="none">
        {({ isExpanded }) => (
          <>
            <Heading as="h2" m={0}>
              <AccordionButton
                aria-label={`${accordionHeading} panel`}
                p={0}
                fontSize="medium"
                fontWeight="bold"
                lineHeight="32px"
              >
                <Text as="span" flex="1" textAlign="left">
                  {accordionHeading}
                </Text>
                {iconShouldFlip ? (
                  <AccordionIcon
                    transform={isExpanded ? "rotate(0deg)" : "rotate(180deg)"}
                  />
                ) : (
                  <AccordionIcon />
                )}
              </AccordionButton>
            </Heading>

            <AccordionPanel
              padding={1}
              overflowY={"hidden"}
              overflow={"scroll"}
              sx={{ scrollbarWidth: "none" }}
            >
              {children}
            </AccordionPanel>
          </>
        )}
      </AccordionItem>
    </Accordion>
  );
}
