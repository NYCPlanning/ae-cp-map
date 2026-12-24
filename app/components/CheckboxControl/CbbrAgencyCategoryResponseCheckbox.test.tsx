import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { CbbrAgencyCategoryResponseCheckbox } from ".";

const cbbrAgencyCategoryResponses = [
  { id: 1, description: "Approved." },
  { id: 2, description: "Denied." },
  { id: 3, description: "Under review." },
];

const renderCheckboxes = (selectedIds: number[] | null) => {
  const onSelectedIdsChange = vi.fn();
  render(
    <CbbrAgencyCategoryResponseCheckbox
      cbbrAgencyCategoryResponses={cbbrAgencyCategoryResponses}
      selectedIds={selectedIds}
      onSelectedIdsChange={onSelectedIdsChange}
    />,
  );
  return onSelectedIdsChange;
};

const getChecked = () =>
  screen
    .getAllByRole<HTMLInputElement>("checkbox")
    .map(({ checked }) => checked);

describe("CbbrAgencyCategoryResponseCheckbox", () => {
  it("checks every response when the filter is not applied", () => {
    renderCheckboxes(null);

    expect(getChecked()).toEqual([true, true, true, true]);
  });

  it("checks only the selected responses", () => {
    renderCheckboxes([2]);

    expect(getChecked()).toEqual([true, false, true, false]);
  });

  it("checks nothing when no response is selected", () => {
    renderCheckboxes([]);

    expect(getChecked()).toEqual([false, false, false, false]);
  });

  it("selects and unselects a response", async () => {
    const onSelectedIdsChange = renderCheckboxes([2]);

    await userEvent.click(screen.getByText("Approved"));
    expect(onSelectedIdsChange).toHaveBeenLastCalledWith([2, 1]);

    await userEvent.click(screen.getByText("Denied"));
    expect(onSelectedIdsChange).toHaveBeenLastCalledWith([]);
  });

  it("unselects everything when everything is selected", async () => {
    const onSelectedIdsChange = renderCheckboxes(null);

    await userEvent.click(screen.getByText("Select All"));

    expect(onSelectedIdsChange).toHaveBeenLastCalledWith([]);
  });

  it("selects everything when only some responses are selected", async () => {
    const onSelectedIdsChange = renderCheckboxes([2]);

    await userEvent.click(screen.getByText("Select All"));

    expect(onSelectedIdsChange).toHaveBeenLastCalledWith(null);
  });
});
