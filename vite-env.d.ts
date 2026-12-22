interface ImportMetaEnv {
  readonly VITE_ZONING_API_URL?: string;
  readonly VITE_BASEMAP_URL?: string;
  readonly VITE_STATE_OF_GOOD_REPAIR?: string;
  readonly VITE_PRINT_MAP_FEATURE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
