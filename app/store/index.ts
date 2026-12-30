import { create } from "zustand";
import type { FacilityCategoryStore } from "./facility-category";
import { createFacilityCategoryStore } from "./facility-category";
import type { ExportDataModalStore } from "./export-data-modal";
import { createExportDataModalStore } from "./export-data-modal";
import type { MapTooltipStore } from "./map-tooltip";
import { createMapTooltipStore } from "./map-tooltip";
import type { AnnouncementBannerStore } from "./announcement-banner";
import { createAnnouncementBannerStore } from "./announcement-banner";

export type Store = FacilityCategoryStore &
  ExportDataModalStore &
  MapTooltipStore &
  AnnouncementBannerStore;

export const useStore = create<Store>((...a) => ({
  ...createFacilityCategoryStore(...a),
  ...createExportDataModalStore(...a),
  ...createMapTooltipStore(...a),
  ...createAnnouncementBannerStore(...a),
}));
