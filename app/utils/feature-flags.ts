import { env } from "./env";

export type FeatureFlag = "printMapFeature" | "stateOfGoodRepair";

export const isFeatureEnabled = (flag: FeatureFlag) => env[flag] === "ON";
