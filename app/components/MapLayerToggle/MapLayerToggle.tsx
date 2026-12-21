import { PlacementWithLogical } from "@chakra-ui/react";
import {
  Box,
  FormControl,
  FormLabel,
  HStack,
  IconButton,
  InfoIcon,
  Switch,
  Text,
  Tooltip,
  useBreakpointValue,
} from "@nycplanning/streetscape";

export function MapLayerToggle({
  id,
  label,
  isChecked,
  onChange,
  tooltipLabel,
  legendIcon,
}: {
  id: string;
  label: string;
  isChecked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  tooltipLabel: string;
  legendIcon: string;
}) {
  const tooltipPlacement =
    useBreakpointValue<PlacementWithLogical>({
      base: "bottom-start",
      md: "right",
    }) ?? "bottom";

  return (
    <FormControl
      display="flex"
      alignItems="flex-start"
      justifyContent="space-between"
      gap={3}
      paddingTop={2}
    >
      <HStack alignItems={"flex-start"}>
        <Switch
          id={id}
          aria-label={`Show ${label} layer`}
          isChecked={isChecked}
          onChange={onChange}
        />
        <FormLabel htmlFor={id} padding={"0"}>
          <Text
            as="span"
            fontWeight="medium"
            fontSize={{ base: "md", "2xl": "sm" }}
            lineHeight="1.2"
            color="gray.600"
          >
            {label}
          </Text>
        </FormLabel>
      </HStack>

      <HStack spacing={3} alignItems="flex-start">
        <Tooltip
          hasArrow
          label={tooltipLabel}
          maxWidth={"15rem"}
          placement={tooltipPlacement}
        >
          <IconButton
            aria-label={`information about the ${label}`}
            icon={<InfoIcon boxSize={5} verticalAlign={"top"} />}
            size="sm"
            isRound
            borderColor={"white"}
            borderStyle="solid"
            border={"none"}
            color={"gray.600"}
            minHeight="auto"
            minWidth="auto"
            backgroundColor={"white"}
            verticalAlign={"top"}
            _hover={{
              bg: "blackAlpha.100",
            }}
            _focus={{ borderColor: "white" }}
          />
        </Tooltip>
        <Box
          height={"1.25rem"}
          width={"1.25rem"}
          backgroundImage={`/layers/${legendIcon}.svg`}
          backgroundSize={"100% 100%"}
        ></Box>
      </HStack>
    </FormControl>
  );
}
