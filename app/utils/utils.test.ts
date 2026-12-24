import {
  handleCommitmentTotalsInputs,
  checkCommitmentTotalInputsAreValid,
  formatResultsTotal,
  formatDistance,
  splitNumericSearchParam,
  splitSearchParam,
} from "./utils";

describe("splitSearchParam", () => {
  it("should return null when the param is missing", () => {
    expect(splitSearchParam(null)).toBeNull();
    expect(splitNumericSearchParam(null)).toBeNull();
  });

  it("should return an empty list when the param is empty", () => {
    expect(splitSearchParam("")).toEqual([]);
    expect(splitNumericSearchParam("")).toEqual([]);
  });

  it("should split a comma-separated param", () => {
    expect(splitSearchParam("Public,Not specified")).toEqual([
      "Public",
      "Not specified",
    ]);
    expect(splitNumericSearchParam("1,20")).toEqual([1, 20]);
  });
});

describe("handleCommitmentTotalsInputs", () => {
  it("should return the defaults when passed null min and max", async () => {
    const result = handleCommitmentTotalsInputs(null, null);
    expect(result.commitmentsTotalMinInputValue === "").toBe(true);
    expect(result.commitmentsTotalMaxInputValue === "").toBe(true);
    expect(result.commitmentsTotalMinSelectValue === "K").toBe(true);
    expect(result.commitmentsTotalMaxSelectValue === "K").toBe(true);
  });

  it("should return the defaults when passed an empty string for min and max", async () => {
    const result = handleCommitmentTotalsInputs("", "");
    expect(result.commitmentsTotalMinInputValue === "").toBe(true);
    expect(result.commitmentsTotalMaxInputValue === "").toBe(true);
    expect(result.commitmentsTotalMinSelectValue === "K").toBe(true);
    expect(result.commitmentsTotalMaxSelectValue === "K").toBe(true);
  });

  it("should return the defaults when passed 0 min and max", async () => {
    const result = handleCommitmentTotalsInputs("0", "0");
    expect(result.commitmentsTotalMinInputValue === "").toBe(true);
    expect(result.commitmentsTotalMaxInputValue === "").toBe(true);
    expect(result.commitmentsTotalMinSelectValue === "K").toBe(true);
    expect(result.commitmentsTotalMaxSelectValue === "K").toBe(true);
  });

  it("should return the defaults when passed values between 0 and 1000", async () => {
    const result = handleCommitmentTotalsInputs("1", "999.9999");
    expect(result.commitmentsTotalMinInputValue === "").toBe(true);
    expect(result.commitmentsTotalMaxInputValue === "").toBe(true);
    expect(result.commitmentsTotalMinSelectValue === "K").toBe(true);
    expect(result.commitmentsTotalMaxSelectValue === "K").toBe(true);
  });

  it("should return the defaults when passed values between -1000 and 0", async () => {
    const result = handleCommitmentTotalsInputs("-999.9999", "-1");
    expect(result.commitmentsTotalMinInputValue === "").toBe(true);
    expect(result.commitmentsTotalMaxInputValue === "").toBe(true);
    expect(result.commitmentsTotalMinSelectValue === "K").toBe(true);
    expect(result.commitmentsTotalMaxSelectValue === "K").toBe(true);
  });

  it("should return the correct values when passed values between 1000 and 1000000", async () => {
    const result = handleCommitmentTotalsInputs("2000", "12345.67");
    expect(result.commitmentsTotalMinInputValue === "2").toBe(true);
    expect(result.commitmentsTotalMaxInputValue === "12.34567").toBe(true);
    expect(result.commitmentsTotalMinSelectValue === "K").toBe(true);
    expect(result.commitmentsTotalMaxSelectValue === "K").toBe(true);
  });

  it("should return the correct values when passed values between -1000000 and -1000", async () => {
    const result = handleCommitmentTotalsInputs("-12345.67", "-2000");
    expect(result.commitmentsTotalMinInputValue === "-12.34567").toBe(true);
    expect(result.commitmentsTotalMaxInputValue === "-2").toBe(true);
    expect(result.commitmentsTotalMinSelectValue === "K").toBe(true);
    expect(result.commitmentsTotalMaxSelectValue === "K").toBe(true);
  });

  it("should return the correct values when passed values between 1000000 and 1000000000", async () => {
    const result = handleCommitmentTotalsInputs("2000000", "12345678");
    expect(result.commitmentsTotalMinInputValue === "2").toBe(true);
    expect(result.commitmentsTotalMaxInputValue === "12.345678").toBe(true);
    expect(result.commitmentsTotalMinSelectValue === "M").toBe(true);
    expect(result.commitmentsTotalMaxSelectValue === "M").toBe(true);
  });

  it("should return the correct values when passed values between -1000000000 and -1000000", async () => {
    const result = handleCommitmentTotalsInputs("-12345678", "-2000000");
    expect(result.commitmentsTotalMinInputValue === "-12.345678").toBe(true);
    expect(result.commitmentsTotalMaxInputValue === "-2").toBe(true);
    expect(result.commitmentsTotalMinSelectValue === "M").toBe(true);
    expect(result.commitmentsTotalMaxSelectValue === "M").toBe(true);
  });

  it("should return the correct values when passed values greater than 1000000000", async () => {
    const result = handleCommitmentTotalsInputs("2000000000", "123456780000");
    expect(result.commitmentsTotalMinInputValue === "2").toBe(true);
    expect(result.commitmentsTotalMaxInputValue === "123.45678").toBe(true);
    expect(result.commitmentsTotalMinSelectValue === "B").toBe(true);
    expect(result.commitmentsTotalMaxSelectValue === "B").toBe(true);
  });

  it("should return the correct values when passed values less than -1000000000", async () => {
    const result = handleCommitmentTotalsInputs("-123456780000", "-2000000000");
    expect(result.commitmentsTotalMinInputValue === "-123.45678").toBe(true);
    expect(result.commitmentsTotalMaxInputValue === "-2").toBe(true);
    expect(result.commitmentsTotalMinSelectValue === "B").toBe(true);
    expect(result.commitmentsTotalMaxSelectValue === "B").toBe(true);
  });

  it("should return the incorrect input values when passed some values with decimals due to JS float issues", async () => {
    const result = handleCommitmentTotalsInputs("1234.56", "12345.6789");
    expect(result.commitmentsTotalMinInputValue === "1.23456").toBe(false);
    expect(result.commitmentsTotalMinInputValue === "1.2345599999999999").toBe(
      true,
    );
    expect(result.commitmentsTotalMaxInputValue === "12.3456789").toBe(false);
    expect(result.commitmentsTotalMaxInputValue === "12.345678900000001").toBe(
      true,
    );
    expect(result.commitmentsTotalMinSelectValue === "K").toBe(true);
    expect(result.commitmentsTotalMaxSelectValue === "K").toBe(true);
  });
});

describe("checkCommitmentTotalInputsAreValid", () => {
  it("should return true for default state", async () => {
    const result = checkCommitmentTotalInputsAreValid({
      commitmentsTotalMinInputValue: "",
      commitmentsTotalMaxInputValue: "",
      commitmentsTotalMinSelectValue: "K",
      commitmentsTotalMaxSelectValue: "K",
    });
    expect(result).toBe(true);
  });

  it("should return true when select values have changed and inputs are blank", async () => {
    const result = checkCommitmentTotalInputsAreValid({
      commitmentsTotalMinInputValue: "",
      commitmentsTotalMaxInputValue: "",
      commitmentsTotalMinSelectValue: "B",
      commitmentsTotalMaxSelectValue: "M",
    });
    expect(result).toBe(true);
  });

  it("should return true when only a minimum has been input", async () => {
    const result = checkCommitmentTotalInputsAreValid({
      commitmentsTotalMinInputValue: "1",
      commitmentsTotalMaxInputValue: "",
      commitmentsTotalMinSelectValue: "K",
      commitmentsTotalMaxSelectValue: "K",
    });
    expect(result).toBe(true);
  });

  it("should return true when only a maximum has been input", async () => {
    const result = checkCommitmentTotalInputsAreValid({
      commitmentsTotalMinInputValue: "",
      commitmentsTotalMaxInputValue: "1",
      commitmentsTotalMinSelectValue: "K",
      commitmentsTotalMaxSelectValue: "K",
    });
    expect(result).toBe(true);
  });

  it("should return true when MinInput < MaxInput and MinSelect = MaxSelect", async () => {
    const result = checkCommitmentTotalInputsAreValid({
      commitmentsTotalMinInputValue: "1",
      commitmentsTotalMaxInputValue: "2",
      commitmentsTotalMinSelectValue: "K",
      commitmentsTotalMaxSelectValue: "K",
    });
    expect(result).toBe(true);
  });

  it("should return false when MinInput > MaxInput and MinSelect = MaxSelect", async () => {
    const result = checkCommitmentTotalInputsAreValid({
      commitmentsTotalMinInputValue: "2",
      commitmentsTotalMaxInputValue: "1",
      commitmentsTotalMinSelectValue: "K",
      commitmentsTotalMaxSelectValue: "K",
    });
    expect(result).toBe(false);
  });

  it("should return true when MinInput = MaxInput and MinSelect '<' MaxSelect", async () => {
    const result = checkCommitmentTotalInputsAreValid({
      commitmentsTotalMinInputValue: "1",
      commitmentsTotalMaxInputValue: "1",
      commitmentsTotalMinSelectValue: "K",
      commitmentsTotalMaxSelectValue: "M",
    });
    expect(result).toBe(true);
  });

  it("should return false when MinInput = MaxInput and MinSelect '>' MaxSelect", async () => {
    const result = checkCommitmentTotalInputsAreValid({
      commitmentsTotalMinInputValue: "1",
      commitmentsTotalMaxInputValue: "1",
      commitmentsTotalMinSelectValue: "M",
      commitmentsTotalMaxSelectValue: "K",
    });
    expect(result).toBe(false);
  });

  it("should return true when MinInput < MaxInput, both are negative, and MinSelect = MaxSelect", async () => {
    const result = checkCommitmentTotalInputsAreValid({
      commitmentsTotalMinInputValue: "-2",
      commitmentsTotalMaxInputValue: "-1",
      commitmentsTotalMinSelectValue: "K",
      commitmentsTotalMaxSelectValue: "K",
    });
    expect(result).toBe(true);
  });

  it("should return false when MinInput > MaxInput, both are negative, and MinSelect = MaxSelect", async () => {
    const result = checkCommitmentTotalInputsAreValid({
      commitmentsTotalMinInputValue: "-1",
      commitmentsTotalMaxInputValue: "-2",
      commitmentsTotalMinSelectValue: "K",
      commitmentsTotalMaxSelectValue: "K",
    });
    expect(result).toBe(false);
  });

  it("should return true when MinInput < MaxInput and MinInput is negative", async () => {
    const result = checkCommitmentTotalInputsAreValid({
      commitmentsTotalMinInputValue: "-200",
      commitmentsTotalMaxInputValue: "1",
      commitmentsTotalMinSelectValue: "B",
      commitmentsTotalMaxSelectValue: "K",
    });
    expect(result).toBe(true);
  });

  it("should return true when MinInput > MaxInput and MaxInput is negative", async () => {
    const result = checkCommitmentTotalInputsAreValid({
      commitmentsTotalMinInputValue: "200",
      commitmentsTotalMaxInputValue: "-1",
      commitmentsTotalMinSelectValue: "B",
      commitmentsTotalMaxSelectValue: "K",
    });
    expect(result).toBe(false);
  });
});

describe("formatResultsTotal", () => {
  it("should round to the nearest thousand when input is over 4 digits", async () => {
    const result = formatResultsTotal(12345);
    expect(result === "12K").toBe(true);
  });
  it("should round to the nearest thousand when input is 4 digits and rounded decimal place is 0", async () => {
    const result = formatResultsTotal(1023);
    expect(result === "1K").toBe(true);
  });
  it("should round to the nearest thousand with one decimal place when input is 4 digits and rounded decimal place is not 0", async () => {
    const result = formatResultsTotal(1234);
    expect(result === "1.2K").toBe(true);
  });
  it("should return the input unchanged when input is less than 4 digits", async () => {
    const result = formatResultsTotal(123);
    expect(result === 123).toBe(true);
  });
});

describe("formatDistance", () => {
  it("should format results in feet for less than half a mile", async () => {
    const result = formatDistance(100);
    expect(result === "100 ft").toBe(true);
  });
  it("should format results in miles for greater than or equal to half a mile", async () => {
    const result = formatDistance(5280);
    expect(result === "1 mi").toBe(true);
  });
});
