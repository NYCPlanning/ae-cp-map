import { render, screen } from "@testing-library/react";
import { PrintPreview } from ".";

const viewState = { longitude: -74, latitude: 40.7, zoom: 10 };

describe("PrintPreview", () => {
  it("renders the map, the sidebar, a scale bar and a north arrow", () => {
    render(
      <PrintPreview viewState={viewState} sidebar="Legend">
        The map
      </PrintPreview>,
    );

    expect(screen.getByText("The map")).toBeInTheDocument();
    expect(screen.getByText("Legend")).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "Scale bar: 5 mi" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: "North arrow" }),
    ).toBeInTheDocument();
  });

  it("points the arrow north when the map is rotated", () => {
    render(
      <PrintPreview viewState={{ ...viewState, bearing: 90 }}>
        The map
      </PrintPreview>,
    );

    expect(
      screen.getByRole("img", { name: "North arrow" }).querySelector("svg"),
    ).toHaveStyle({ transform: "rotate(-90deg)" });
  });
});
