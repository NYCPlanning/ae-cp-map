import { redirect } from "react-router";
import { env } from "~/utils/env";

// Kept out of PrintMap.tsx so it can be unit tested: the React Router Vite
// plugin strips `loader` exports from route modules in tests.
export async function loader() {
  if (env.printMapFeature !== "ON") {
    throw redirect("/");
  }
  return null;
}
