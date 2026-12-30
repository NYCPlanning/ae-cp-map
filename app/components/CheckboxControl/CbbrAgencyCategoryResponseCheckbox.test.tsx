import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { CommunityBoardBudgetRequestAgencyCategoryResponse } from "~/gen";
import { CbbrAgencyCategoryResponseCheckbox } from ".";

const cbbrAgencyCategoryResponses: CommunityBoardBudgetRequestAgencyCategoryResponse[] =
  [
    { id: 1, description: "This request has already been completed." },
    { id: 2, description: "Agency supports but cannot accommodate" },
    { id: 4, description: "Agency supports and can accommodate" },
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

    await userEvent.click(
      screen.getByText("This request has already been completed"),
    );
    expect(onSelectedIdsChange).toHaveBeenLastCalledWith([2, 1]);

    await userEvent.click(
      screen.getByText("Agency supports but cannot accommodate"),
    );
    expect(onSelectedIdsChange).toHaveBeenLastCalledWith([]);
  });

  it("turns the filter off when the last unselected response is selected", async () => {
    const onSelectedIdsChange = renderCheckboxes([1, 2]);

    await userEvent.click(
      screen.getByText("Agency supports and can accommodate"),
    );

    expect(onSelectedIdsChange).toHaveBeenLastCalledWith(null);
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
