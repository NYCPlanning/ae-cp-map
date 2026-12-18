import { defineConfig, devices } from "@playwright/test";

const APP_URL = "http://localhost:4173";
// The test runs against the staging Zoning API by default.
// Set E2E_ZONING_API_URL to use another one, such as a local API.
const ZONING_API_URL =
  process.env.E2E_ZONING_API_URL ??
  "https://staging-zoning-api.nycplanningdigital.com";

export default defineConfig({
  testDir: "./tests",
  forbidOnly: !!process.env.CI,
  use: {
    ...devices["Desktop Chrome"],
    baseURL: APP_URL,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run build && npm run start",
    // Using `port: 4173` instead of `url: "http://localhost:4173"` here means that we only wait for the port to open, not for the page to finish loading, which helps us get faster feedback if there's a server error
    port: 4173,
    timeout: 60_000,
    env: {
      PORT: "4173",
      VITE_ZONING_API_URL: ZONING_API_URL,
      VITE_BASEMAP_URL: "https://tiles.planninglabs.nyc",
      VITE_STATE_OF_GOOD_REPAIR: "OFF",
    },
  },
});
