import type { AppSettings } from "@core/utils/settings";
import { createContext } from "react";

export type SettingsContextType = {
    settings: AppSettings;
    updateSoundSetting: (enabled: boolean) => Promise<void>;
    updateVibrationSetting: (enabled: boolean) => Promise<void>;
    isLoading: boolean;
};

export const SettingsContext = createContext<SettingsContextType | undefined>(
    undefined
);
