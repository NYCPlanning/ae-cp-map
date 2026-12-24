import { render, screen } from "@testing-library/react";
import { userEvent } from "@testing-library/user-event";
import { createRoutesStub, type LoaderFunction } from "react-router";
import { useLatestSearchParams, useUpdateSearchParams } from "./utils";

describe("useUpdateSearchParams", () => {
  it("keeps every change made while the loaders are running", async () => {
    const Page = () => {
      const [, updateSearchParams] = useUpdateSearchParams();
      return (
        <>
          <output>{useLatestSearchParams().toString()}</output>
          <button onClick={() => updateSearchParams({ managingAgency: "BPL" })}>
            Agency
          </button>
          <button onClick={() => updateSearchParams({ agencyBudget: "HN" })}>
            Budget
          </button>
        </>
      );
    };
    const loader = vi
      .fn<LoaderFunction>()
      .mockResolvedValueOnce(null)
      .mockReturnValue(new Promise(() => null));
    const Stub = createRoutesStub([
      { path: "/", Component: Page, loader, HydrateFallback: () => null },
    ]);
    render(<Stub />);

    await userEvent.click(await screen.findByText("Agency"));
    await userEvent.click(screen.getByText("Budget"));

    expect(screen.getByRole("status")).toHaveTextContent(
      "managingAgency=BPL&agencyBudget=HN",
    );
  });
});
