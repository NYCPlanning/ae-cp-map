import { act, render, screen } from "@testing-library/react";
import { PAPER_HEIGHT, PAPER_WIDTH } from "~/utils/print-map";
import { FitPaper } from ".";

describe("FitPaper", () => {
  let resizeTo: (width: number, height: number) => void;
  const disconnect = vi.fn();

  beforeEach(() => {
    vi.stubGlobal(
      "ResizeObserver",
      class {
        constructor(callback: (entries: unknown[]) => void) {
          resizeTo = (width, height) =>
            act(() => callback([{ contentRect: { width, height } }]));
        }
        observe = vi.fn();
        disconnect = disconnect;
      },
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("scales the paper again whenever the available space changes", () => {
    const { unmount } = render(<FitPaper>The paper</FitPaper>);
    const paper = screen.getByTestId("scaled-paper");

    resizeTo(PAPER_WIDTH / 4, PAPER_HEIGHT);
    expect(paper).toHaveStyle({ transform: "scale(0.25)" });

    resizeTo(PAPER_WIDTH, PAPER_HEIGHT / 2);
    expect(paper).toHaveStyle({ transform: "scale(0.5)" });

    unmount();
    expect(disconnect).toHaveBeenCalled();
  });
});
