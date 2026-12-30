import { render, screen } from "@testing-library/react";
import { PrintPreview } from ".";

describe("PrintPreview", () => {
  it("renders the sidebar", () => {
    render(<PrintPreview sidebar="Legend" />);

    expect(screen.getByText("Legend")).toBeInTheDocument();
  });
});
