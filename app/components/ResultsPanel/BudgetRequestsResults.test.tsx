import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { DarkableIconProps } from "@nycplanning/streetscape";
import type { CommunityBoardBudgetRequestPage } from "~/gen";
import { analytics } from "~/utils/analytics";
import { BudgetRequestsResults } from "./BudgetRequestsResults";

const { navigateMock, setHoveredOverItemMock } = vi.hoisted(() => ({
  navigateMock: vi.fn(),
  setHoveredOverItemMock: vi.fn(),
}));

vi.mock("react-router", async () => {
  const mod =
    await vi.importActual<typeof import("react-router")>("react-router");

  return {
    ...mod,
    useNavigate: () => navigateMock,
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
    <BudgetRequestsResults
      budgetRequests={budgetRequests}
      isNavigating={false}
      policyAreaIcons={policyAreaIcons}
    />,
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

  it("calls navigate and records analytics when clicked", async () => {
    renderResults();

    await userEvent.click(screen.getByText("Test budget request"));

    expect(navigateMock).toHaveBeenCalledWith({
      search: "?from=map",
      pathname: "community-board-budget-requests/CB01",
    });
    expect(analytics).toHaveBeenCalledWith({
      category: "Community Board Budget Requests",
      action: "Click",
      pathname: "community-board-budget-requests/CB01",
    });
  });
});
