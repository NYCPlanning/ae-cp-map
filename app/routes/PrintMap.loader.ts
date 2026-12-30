import { LoaderFunctionArgs, redirect } from "react-router";
import { findCapitalProjectManagingAgencies } from "~/gen";
import { env } from "~/utils/env";
import { isFeatureEnabled } from "~/utils/feature-flags";
import { findSelectedGeographyBounds } from "~/utils/selected-geography";

// Kept out of PrintMap.tsx so it can be unit tested: the React Router Vite
// plugin strips `loader` exports from route modules in tests.
export async function loader({ request }: LoaderFunctionArgs) {
  if (!isFeatureEnabled("printMapFeature")) {
    throw redirect("/");
  }

  const { searchParams } = new URL(request.url);
  // Only what the map layers need to render
  const [{ managingAgencies }, selectedBounds] = await Promise.all([
    findCapitalProjectManagingAgencies({
      baseURL: `${env.zoningApiUrl}/api`,
    }),
    findSelectedGeographyBounds(searchParams),
  ]);

  return { managingAgencies, selectedBounds };
}
