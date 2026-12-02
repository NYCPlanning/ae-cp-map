import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { Agency, CapitalProject } from "~/gen";
import { analytics } from "~/utils/analytics";
import { CapitalProjectsResults } from "./CapitalProjectsResults";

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

const capitalProject: CapitalProject = {
  id: "CP01",
  description: "Test capital project",
  managingCode: "123",
  managingAgency: "ABC",
  minDate: "2022-07-01",
  maxDate: "2024-06-30",
  category: null,
};

const agencies: Agency[] = [
  {
    initials: "ABC",
    name: "Test Agency",
    oversightLevel: null,
  },
];

function renderResults(capitalProjects: CapitalProject[] = [capitalProject]) {
  return render(
    <CapitalProjectsResults
      agencies={agencies}
      capitalProjects={capitalProjects}
      isNavigating={false}
    />,
  );
}

describe("CapitalProjectsResults", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders a warning when there are no projects", () => {
    renderResults([]);

    expect(screen.getByText(/No results/)).toBeInTheDocument();
  });

  it("renders a card for each project", () => {
    renderResults();

    expect(screen.getByText("Test capital project")).toBeInTheDocument();
    expect(screen.getByText("Test Agency")).toBeInTheDocument();
  });

  it("calls navigate and records analytics when clicked", async () => {
    renderResults();

    await userEvent.click(screen.getByText("Test capital project"));

    expect(navigateMock).toHaveBeenCalledWith({
      search: "?from=map",
      pathname: "capital-projects/123/CP01",
    });
    expect(analytics).toHaveBeenCalledWith({
      category: "Capital Project",
      action: "Click",
      name: "capital-projects/123/CP01",
    });
  });
});
