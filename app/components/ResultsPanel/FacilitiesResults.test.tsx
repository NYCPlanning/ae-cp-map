import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import type { Agency, FacilityPage } from "~/gen";
import { analytics } from "~/utils/analytics";
import { FacilitiesResults } from "./FacilitiesResults";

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

type Facility = FacilityPage["facilities"][number];

const facility: Facility = {
  id: "F01",
  name: "Test facility",
  oversightAgencyInitials: "ABC",
  categoryId: 1,
  hasSogrData: false,
};

const agencies: Agency[] = [
  {
    initials: "ABC",
    name: "Test Agency",
    oversightLevel: null,
  },
];

function renderResults(facilities: Facility[] = [facility]) {
  return render(
    <FacilitiesResults
      agencies={agencies}
      facilities={facilities}
      isNavigating={false}
    />,
  );
}

describe("FacilitiesResults", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders a warning when there are no facilities", () => {
    renderResults([]);

    expect(screen.getByText(/No results/)).toBeInTheDocument();
  });

  it("renders a card for each facility", () => {
    renderResults();

    expect(screen.getByText("Test facility")).toBeInTheDocument();
    expect(screen.getByText("Test Agency")).toBeInTheDocument();
  });

  it("calls navigate and records analytics when clicked", async () => {
    renderResults();

    await userEvent.click(screen.getByText("Test facility"));

    expect(navigateMock).toHaveBeenCalledWith({
      search: "?from=map",
      pathname: "facilities/F01",
    });
    expect(analytics).toHaveBeenCalledWith({
      category: "Facilities",
      action: "Click",
      pathname: "facilities/F01",
    });
  });
});
