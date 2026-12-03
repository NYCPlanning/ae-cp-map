import {
  Flex,
  Select,
  NumberInput,
  NumberInputField,
  FormLabel,
} from "@nycplanning/streetscape";
import { FormEvent } from "react";

export interface ProjectAmountMenuInputProps {
  inputId: string;
  label: string;
  inputValue?: null | string;
  selectValue: string;
  commitmentTotalInputsAreValid: boolean;
  onInputValueChange?: (value: null | string) => void;
  onSelectValueChange?: (value: string) => void;
}
export function ProjectAmountMenuInput({
  inputId,
  label,
  inputValue,
  selectValue = "K",
  commitmentTotalInputsAreValid,
  onInputValueChange = () => null,
  onSelectValueChange = () => null,
}: ProjectAmountMenuInputProps) {
  return (
    <Flex direction={"column"}>
      <FormLabel
        id={`${inputId}-label`}
        htmlFor={inputId}
        color="gray.600"
        fontSize={"xs"}
        fontWeight={"medium"}
        mb={0}
      >
        {label}
      </FormLabel>
      <Flex>
        <NumberInput
          maxWidth={"4rem"}
          value={inputValue ?? ""}
          isInvalid={!commitmentTotalInputsAreValid}
        >
          <NumberInputField
            id={inputId}
            aria-labelledby={`project-amount-label ${inputId}-label`}
            borderRightRadius={0}
            onChange={(event) => onInputValueChange(event.target.value)}
          />
        </NumberInput>
        <Select
          iconSize="sm"
          borderLeftRadius={0}
          maxWidth={"4rem"}
          variant="base"
          isCancellable={false}
          onChange={(e: FormEvent<HTMLSelectElement> | undefined) =>
            e && onSelectValueChange(e.currentTarget.value)
          }
          value={selectValue}
          isInvalid={!commitmentTotalInputsAreValid}
        >
          <option value="K">K</option>
          <option value="M">M</option>
          <option value="B">B</option>
        </Select>
      </Flex>
    </Flex>
  );
}
