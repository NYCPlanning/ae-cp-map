import { create } from "zustand";
import type { ExportDataModalStore } from "./export-data-modal";
import { createExportDataModalStore } from "./export-data-modal";
import type { MapTooltipStore } from "./map-tooltip";
import { createMapTooltipStore } from "./map-tooltip";
import type { AnnouncementBannerStore } from "./announcement-banner";
import { createAnnouncementBannerStore } from "./announcement-banner";

export type Store = ExportDataModalStore &
  MapTooltipStore &
  AnnouncementBannerStore;

export const useStore = create<Store>((...a) => ({
  ...createExportDataModalStore(...a),
  ...createMapTooltipStore(...a),
  ...createAnnouncementBannerStore(...a),
}));
