import { env } from "~/utils/env";

export type FeatureFlag = "printMapFeature" | "stateOfGoodRepair";

/**
 * Sets a feature flag for every test in the enclosing `describe` block and
 * restores the original value after each test.
 *
 * This only affects code that reads `env.<flag>` when it runs. A value
 * destructured from `env` at module load (`const { flag } = env;`) is already
 * fixed by the time the test runs.
 *
 * @example
 * describe("when the flag is OFF", () => {
 *   withFeature("printMapFeature", "OFF");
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
