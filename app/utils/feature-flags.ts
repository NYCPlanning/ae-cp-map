import { env } from "./env";

export type FeatureFlag = "stateOfGoodRepair";

export const isFeatureEnabled = (flag: FeatureFlag) => env[flag] === "ON";
