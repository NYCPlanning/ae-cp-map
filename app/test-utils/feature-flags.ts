import { env } from "~/utils/env";
import type { FeatureFlag } from "~/utils/feature-flags";

/**
 * Sets a feature flag for every test in the enclosing `describe` block and
 * restores the original value after each test.
 *
 * @example
 * describe("when the flag is OFF", () => {
 *   withFeature("stateOfGoodRepair", "OFF");
 *   it("...", () => {});
 * });
 */
export function withFeature(flag: FeatureFlag, value: "ON" | "OFF") {
  let original: string;

  beforeEach(() => {
    original = env[flag];
    env[flag] = value;
  });

  afterEach(() => {
    env[flag] = original;
  });
}
