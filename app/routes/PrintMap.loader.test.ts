import { redirect } from "react-router";
import { loader } from "./PrintMap.loader";
import { withFeature } from "~/test-utils/feature-flags";

const redirectResponse = new Response(null, { status: 302 });

vi.mock("react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("react-router")>()),
  redirect: vi.fn(() => redirectResponse),
}));

describe("PrintMap loader", () => {
  afterEach(() => {
    vi.mocked(redirect).mockClear();
  });

  describe("when the feature flag is OFF", () => {
    withFeature("printMapFeature", "OFF");

    it("redirects to /", async () => {
      await expect(loader()).rejects.toBe(redirectResponse);
      expect(redirect).toHaveBeenCalledWith("/");
    });
  });

  describe("when the feature flag is ON", () => {
    withFeature("printMapFeature", "ON");

    it("does not redirect", async () => {
      await expect(loader()).resolves.toBeNull();
      expect(redirect).not.toHaveBeenCalled();
    });
  });
});
