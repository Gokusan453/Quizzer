import { Audio, AVPlaybackStatus } from "expo-av";
import React, { createContext, useContext, useEffect, useRef, useState } from "react";

const bgMusic = require("../../../../assets/sounds/bgmusic.mp3");

type MusicContextType = {
    isPlaying: boolean;
    toggleMusic: () => void;
    stopMusic: () => void;
};

const MusicContext = createContext<MusicContextType>({
    isPlaying: false,
    toggleMusic: () => { },
    stopMusic: () => { },
});

export const MusicProvider = ({ children }: { children: React.ReactNode }) => {
    const [isPlaying, setIsPlaying] = useState(false);
    const soundRef = useRef<Audio.Sound | null>(null);
    const hasStarted = useRef(false);

    useEffect(() => {
        const startMusic = async () => {
            if (hasStarted.current) return;
            hasStarted.current = true;

            try {
                const { sound } = await Audio.Sound.createAsync(bgMusic, {
                    isLooping: true,
                    volume: 0.5,
                });
                soundRef.current = sound;
                await sound.playAsync();
                setIsPlaying(true);

                sound.setOnPlaybackStatusUpdate((status: AVPlaybackStatus) => {
                    if (status.isLoaded) {
                        setIsPlaying(status.isPlaying);
                    }
                });
            } catch (error) {
            }
        };

        startMusic();

        return () => {
            soundRef.current?.unloadAsync();
        };
    }, []);

    const toggleMusic = async () => {
        if (!soundRef.current) return;

        try {
            if (isPlaying) {
                await soundRef.current.pauseAsync();
            } else {
                await soundRef.current.playAsync();
            }
        } catch (error) {
        }
    };

    const stopMusic = async () => {
        if (!soundRef.current) return;
        try {
            await soundRef.current.stopAsync();
            setIsPlaying(false);
        } catch (error) {
        }
    };

    return (
        <MusicContext.Provider value={{ isPlaying, toggleMusic, stopMusic }}>
            {children}
        </MusicContext.Provider>
    );
};

export const useMusic = () => useContext(MusicContext);
