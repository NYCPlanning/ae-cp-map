import { render, screen } from "@testing-library/react";
import { StreetscapeProvider } from "@nycplanning/streetscape";
import { WelcomePanel } from "./WelcomePanel";

const navigateMock = vi.fn();

// https://stackoverflow.com/questions/66284286/react-jest-mock-usenavigate
// https://gist.github.com/CarmeloRicarte/ee7b9908c0ef20eae32428de77a0cd4a
vi.mock("react-router", async () => {
  const mod =
    await vi.importActual<typeof import("react-router")>("react-router");
  return {
    ...mod,
    useNavigate: () => navigateMock,
    useOutletContext: () => ({
      isPanelOpen: true,
      setIsPanelOpen: vi.fn(),
    }),
  };
});

const renderWelcomePanel = () =>
  render(
    <StreetscapeProvider>
      <WelcomePanel />
    </StreetscapeProvider>,
  );

describe("WelcomePanel", () => {
  it("should contain a welcome heading", () => {
    renderWelcomePanel();

    expect(
      screen.getByRole("heading", { level: 2, name: "Welcome" }),
    ).toBeVisible();
  });

  it("should contain welcome content", () => {
    renderWelcomePanel();

    expect(
      screen.getByRole("heading", {
        level: 3,
        name: "Learn how New York City invests in building a better future.",
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/designed to help users explore where and how/),
    ).toBeInTheDocument();
  });
});
