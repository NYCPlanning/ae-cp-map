import { render, screen } from "@testing-library/react";
import { PrintPreview } from ".";

describe("PrintPreview", () => {
  it("renders the map and the sidebar", () => {
    render(<PrintPreview sidebar="Legend">The map</PrintPreview>);

    expect(screen.getByText("The map")).toBeInTheDocument();
    expect(screen.getByText("Legend")).toBeInTheDocument();
  });
});
