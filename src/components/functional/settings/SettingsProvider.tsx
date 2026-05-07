import {
    loadSettings,
    saveSoundSetting,
    saveVibrationSetting,
    type AppSettings,
} from "@core/utils/settings";
import { useEffect, useState, type ReactNode } from "react";
import { SettingsContext } from "./SettingsContext";

type SettingsProviderProps = {
    children: ReactNode;
};

const SettingsProvider = ({ children }: SettingsProviderProps) => {
    const [settings, setSettings] = useState<AppSettings>({
        soundEnabled: true,
        vibrationEnabled: true,
    });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const initializeSettings = async () => {
            try {
                const loadedSettings = await loadSettings();
                setSettings(loadedSettings);
            } catch (error) {
            } finally {
                setIsLoading(false);
            }
        };

        initializeSettings();
    }, []);

    const updateSoundSetting = async (enabled: boolean) => {
        await saveSoundSetting(enabled);
        setSettings((prev) => ({ ...prev, soundEnabled: enabled }));
    };

    const updateVibrationSetting = async (enabled: boolean) => {
        await saveVibrationSetting(enabled);
        setSettings((prev) => ({ ...prev, vibrationEnabled: enabled }));
    };

    return (
        <SettingsContext.Provider
            value={{
                settings,
                updateSoundSetting,
                updateVibrationSetting,
                isLoading,
            }}
        >
            {children}
        </SettingsContext.Provider>
    );
};

export default SettingsProvider;
