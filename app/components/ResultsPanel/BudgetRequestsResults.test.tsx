import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import type { DarkableIconProps } from "@nycplanning/streetscape";
import type { CommunityBoardBudgetRequestPage } from "~/gen";
import { analytics } from "~/utils/analytics";
import { BudgetRequestsResults } from "./BudgetRequestsResults";

const { setHoveredOverItemMock } = vi.hoisted(() => ({
  setHoveredOverItemMock: vi.fn(),
}));

vi.mock("react-router", async () => {
  const mod =
    await vi.importActual<typeof import("react-router")>("react-router");

  return {
    ...mod,
    useSearchParams: () => [new URLSearchParams("from=map"), vi.fn()],
    useOutletContext: () => ({
      hoveredOverItem: null,
      setHoveredOverItem: setHoveredOverItemMock,
    }),
  };
});

vi.mock("~/utils/analytics", () => ({
  analytics: vi.fn(),
}));

type BudgetRequest =
  CommunityBoardBudgetRequestPage["communityBoardBudgetRequests"][number];

const budgetRequest: BudgetRequest = {
  id: "CB01",
  cbbrPolicyAreaId: 1,
  title: "Test budget request",
  communityBoardId: "101",
  isMapped: false,
  isContinuedSupport: false,
};

const policyAreaIcons: Record<
  number,
  (props: DarkableIconProps) => JSX.Element
> = {};

function renderResults(budgetRequests: BudgetRequest[] = [budgetRequest]) {
  return render(
    <MemoryRouter>
      <BudgetRequestsResults
        budgetRequests={budgetRequests}
        isNavigating={false}
        policyAreaIcons={policyAreaIcons}
      />
    </MemoryRouter>,
  );
}

describe("BudgetRequestsResults", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders a warning when there are no budget requests", () => {
    renderResults([]);

    expect(screen.getByText(/No results/)).toBeInTheDocument();
  });

  it("renders a card for each budget request", () => {
    renderResults();

    expect(screen.getByText("Test budget request")).toBeInTheDocument();
  });

  it("renders a budget request link and records analytics when clicked", async () => {
    renderResults();

    const budgetRequestLink = screen.getByRole("link", {
      name: /Test budget request/,
    });

    expect(budgetRequestLink).toHaveAttribute(
      "href",
      "/community-board-budget-requests/CB01?from=map",
    );
    await userEvent.click(budgetRequestLink);
    expect(analytics).toHaveBeenCalledWith({
      category: "Community Board Budget Requests",
      action: "Click",
      pathname: "community-board-budget-requests/CB01",
    });
  });
});
