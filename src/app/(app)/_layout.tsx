import { Colors } from "@style/theme";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";

const AppLayout = () => {
  return (
    <>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.primary["500"] },
          headerTintColor: Colors.white,
          headerTitleStyle: { color: Colors.white },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="light" />
    </>
  );
};

export default AppLayout;