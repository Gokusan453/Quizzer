import useAuth from "@functional/auth/useAuth";
import { Redirect } from "expo-router";
import { ActivityIndicator, View } from "react-native";

export default function Index() {
    const { isInitialized, isLoggedIn } = useAuth();

    if (!isInitialized) {
        return (
            <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    if (isLoggedIn) {
        return <Redirect href="/(app)/(tabs)/home" />;
    }

    return <Redirect href="/(auth)/login" />;
}
