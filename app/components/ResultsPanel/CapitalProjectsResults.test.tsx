import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import type { Agency, CapitalProject } from "~/gen";
import { analytics } from "~/utils/analytics";
import { CapitalProjectsResults } from "./CapitalProjectsResults";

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
    <MemoryRouter>
      <CapitalProjectsResults
        agencies={agencies}
        capitalProjects={capitalProjects}
        isNavigating={false}
      />
    </MemoryRouter>,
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

  it("renders a project link and records analytics when clicked", async () => {
    renderResults();

    const projectLink = screen.getByRole("link", {
      name: /Test capital project/,
    });

    expect(projectLink).toHaveAttribute(
      "href",
      "/capital-projects/123/CP01?from=map",
    );
    await userEvent.click(projectLink);

    expect(analytics).toHaveBeenCalledWith({
      category: "Capital Project",
      action: "Click",
      name: "capital-projects/123/CP01",
    });
  });
});
