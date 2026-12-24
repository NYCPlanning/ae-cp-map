import { LoaderFunctionArgs, redirect } from "react-router";
import { loader } from "./PrintMap.loader";
import { withFeature } from "~/test-utils/feature-flags";

const redirectResponse = new Response(null, { status: 302 });

vi.mock("react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-router")>()),
  redirect: vi.fn(() => redirectResponse),
}));

const managingAgencies = [{ initials: "DPR", name: "Parks" }];

vi.mock("~/gen", () => ({
  findCapitalProjectManagingAgencies: async () => ({ managingAgencies }),
}));

const args = {
  request: new Request("http://localhost/print?layers=capital-projects"),
  params: {},
  context: {},
} as LoaderFunctionArgs;

describe("PrintMap loader", () => {
  afterEach(() => {
    vi.mocked(redirect).mockClear();
  });

  describe("when the feature flag is OFF", () => {
    withFeature("printMapFeature", "OFF");

    it("redirects to / with the same search params", async () => {
      await expect(loader(args)).rejects.toBe(redirectResponse);
      expect(redirect).toHaveBeenCalledWith("/?layers=capital-projects");
    });
  });

  describe("when the feature flag is ON", () => {
    withFeature("printMapFeature", "ON");

    it("returns the data that the map layers need", async () => {
      await expect(loader(args)).resolves.toEqual({
        managingAgencies,
        selectedBounds: null,
      });
      expect(redirect).not.toHaveBeenCalled();
    });
  });
});
