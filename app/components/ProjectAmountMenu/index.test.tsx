import { render, screen } from "@testing-library/react";
import { createRoutesStub } from "react-router";
import { ProjectAmountMenu } from ".";

describe("ProjectAmountMenu", () => {
  it("should render project amount label", () => {
    const Stub = createRoutesStub([
      {
        path: "/",
        Component: () => (
          <ProjectAmountMenu
            commitmentsTotalMin={"1000"}
            commitmentsTotalMax={"2000"}
            onValidChange={() => {
              return;
            }}
          />
        ),
      },
    ]);
    render(<Stub />);
    expect(screen.getByText("Project Amount")).toBeInTheDocument();
    expect(
      screen.getByRole("spinbutton", { name: "Project Amount Minimum" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("spinbutton", { name: "Project Amount Maximum" }),
    ).toBeInTheDocument();
  });
});
