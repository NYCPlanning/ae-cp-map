import { LoaderFunctionArgs, redirect } from "react-router";
import { env } from "~/utils/env";

// Kept out of PrintMap.tsx so it can be unit tested: the React Router Vite
// plugin strips `loader` exports from route modules in tests.
export async function loader({ request }: LoaderFunctionArgs) {
  if (env.printMapFeature !== "ON") {
    const { search } = new URL(request.url);
    throw redirect(`/${search}`);
  }
  return null;
}
