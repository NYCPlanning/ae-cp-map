import { redirect } from "react-router";
import { isFeatureEnabled } from "~/utils/feature-flags";

// Kept out of PrintMap.tsx so it can be unit tested: the React Router Vite
// plugin strips `loader` exports from route modules in tests.
export async function loader() {
  if (!isFeatureEnabled("printMapFeature")) {
    throw redirect("/");
  }
  return null;
}
