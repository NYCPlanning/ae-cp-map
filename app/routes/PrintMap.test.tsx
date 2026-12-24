import { StreetscapeProvider } from "@nycplanning/streetscape";
import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import PrintMap from "./PrintMap";

describe("PrintMap", () => {
  it("renders the print page", async () => {
    const Stub = createRoutesStub([{ path: "/print", Component: PrintMap }]);

    render(
      <StreetscapeProvider>
        <Stub initialEntries={["/print?layers=capital-projects"]} />
      </StreetscapeProvider>,
    );

    expect(
      await screen.findByRole("heading", {
        level: 1,
        name: "Capital Planning Data",
      }),
    ).toBeInTheDocument();
  });
});
