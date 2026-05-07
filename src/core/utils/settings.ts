import AsyncStorage from "@react-native-async-storage/async-storage";

const SETTINGS_KEY = "@quiz_settings";

export type AppSettings = {
    soundEnabled: boolean;
    vibrationEnabled: boolean;
};

const defaultSettings: AppSettings = {
    soundEnabled: true,
    vibrationEnabled: true,
};

export const loadSettings = async (): Promise<AppSettings> => {
    try {
        const stored = await AsyncStorage.getItem(SETTINGS_KEY);
        if (stored) {
            return { ...defaultSettings, ...JSON.parse(stored) };
        }
        return defaultSettings;
    } catch (error) {
        return defaultSettings;
    }
};

export const saveSettings = async (settings: AppSettings): Promise<void> => {
    try {
        await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (error) {
    }
};

export const saveSoundSetting = async (enabled: boolean): Promise<void> => {
    const current = await loadSettings();
    await saveSettings({ ...current, soundEnabled: enabled });
};

export const saveVibrationSetting = async (enabled: boolean): Promise<void> => {
    const current = await loadSettings();
    await saveSettings({ ...current, vibrationEnabled: enabled });
};
