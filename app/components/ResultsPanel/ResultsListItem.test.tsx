import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { ResultsListItem } from "./ResultsListItem";

const { setHoveredOverItemMock } = vi.hoisted(() => ({
  setHoveredOverItemMock: vi.fn(),
}));

vi.mock("react-router", async () => {
  const mod =
    await vi.importActual<typeof import("react-router")>("react-router");

  return {
    ...mod,
    useOutletContext: () => ({
      hoveredOverItem: null,
      setHoveredOverItem: setHoveredOverItemMock,
    }),
  };
});

describe("ResultsListItem", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("updates shared hover state when hovered and unhovered", async () => {
    render(
      <ResultsListItem itemId="capital-project-1" onClick={vi.fn()}>
        Test result
      </ResultsListItem>,
    );

    const result = screen.getByText("Test result");

    await userEvent.hover(result);
    expect(setHoveredOverItemMock).toHaveBeenCalledWith("capital-project-1");

    await userEvent.unhover(result);
    expect(setHoveredOverItemMock).toHaveBeenLastCalledWith(null);
  });
});
