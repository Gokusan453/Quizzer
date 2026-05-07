import { Audio } from "expo-av";
import useSettings from "./useSettings";

const sounds = {
    success: require("../../../../assets/sounds/success.mp3"),
    error: require("../../../../assets/sounds/error.mp3"),
};

export const useSoundEffects = () => {
    const { settings } = useSettings();

    const playSound = async (type: "success" | "error") => {
        if (!settings.soundEnabled) return;

        try {
            const { sound } = await Audio.Sound.createAsync(sounds[type]);
            await sound.playAsync();
            sound.setOnPlaybackStatusUpdate((status) => {
                if (status.isLoaded && status.didJustFinish) {
                    sound.unloadAsync();
                }
            });
        } catch (error) {
        }
    };

    const playSuccess = () => playSound("success");
    const playError = () => playSound("error");

    return { playSuccess, playError };
};
