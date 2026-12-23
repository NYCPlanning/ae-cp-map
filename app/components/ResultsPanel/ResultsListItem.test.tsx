import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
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
      <MemoryRouter>
        <ResultsListItem
          itemId="capital-project-1"
          onClick={vi.fn()}
          to="/capital-projects/test"
        >
          Test result
        </ResultsListItem>
      </MemoryRouter>,
    );

    const result = screen.getByText("Test result");
    const resultLink = screen.getByRole("link", { name: "Test result" });

    expect(resultLink).toHaveAttribute("href", "/capital-projects/test");
    await userEvent.tab();
    expect(resultLink).toHaveFocus();

    await userEvent.hover(result);
    expect(setHoveredOverItemMock).toHaveBeenCalledWith("capital-project-1");

    await userEvent.unhover(result);
    expect(setHoveredOverItemMock).toHaveBeenLastCalledWith(null);
  });
});
