import AuthProvider from "@functional/auth/AuthProvider";
import QueryProvider from "@functional/Data/QueryProvider";
import { MusicProvider } from "@functional/music/MusicProvider";
import SettingsProvider from "@functional/settings/SettingsProvider";
import { ThemeProvider } from "@react-navigation/native";
import { Fonts, Theme } from "@style/theme";
import { useFonts } from "expo-font";
import { Slot } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded] = useFonts({
    [Fonts.regular]: require("../../assets/fonts/FiraSans-Regular.ttf"),
    [Fonts.semiBold]: require("../../assets/fonts/FiraSans-SemiBold.ttf"),
    [Fonts.bold]: require("../../assets/fonts/FiraSans-Bold.ttf"),
  });

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded) {
    return null;
  }

  return (
    <QueryProvider>
      <ThemeProvider value={Theme}>
        <SettingsProvider>
          <MusicProvider>
            <AuthProvider>
              <Slot />
            </AuthProvider>
          </MusicProvider>
        </SettingsProvider>
      </ThemeProvider>
    </QueryProvider>
  );
}