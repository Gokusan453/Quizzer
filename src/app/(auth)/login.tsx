import ErrorMessage from "@design/Alert/ErrorMessage";
import ThemedText from "@design/Typography/ThemedText";
import DefaultView from "@design/View/DefaultView";
import useAuth from "@functional/auth/useAuth";
import { authStyles } from "@style/auth.styling";
import { useMutation } from "@tanstack/react-query";
import { Link, useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Login = () => {
    const { login } = useAuth();
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const { mutate, error, isPending } = useMutation({
        mutationFn: async () => {
            const result = await login(email, password);
            if (result.error) {
                throw result.error;
            }
            return result;
        },
        onSuccess: () => {
            router.replace("/(app)/(tabs)/home");
        },
    });

    const handleLogin = () => {
        mutate();
    };

    return (
        <SafeAreaView style={authStyles.safeArea}>
            <ScrollView keyboardShouldPersistTaps="always">
                <DefaultView>
                    <ThemedText type="title" weight="bold" style={authStyles.title}>
                        Inloggen
                    </ThemedText>

                    {!!error && <ErrorMessage error={error} />}

                    <View style={authStyles.inputContainer}>
                        <ThemedText style={authStyles.label}>Email</ThemedText>
                        <TextInput
                            style={authStyles.input}
                            placeholder="john@doe.com"
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={email}
                            onChangeText={setEmail}
                            editable={!isPending}
                        />
                    </View>

                    <View style={authStyles.inputContainer}>
                        <ThemedText style={authStyles.label}>Wachtwoord</ThemedText>
                        <TextInput
                            style={authStyles.input}
                            placeholder="Wachtwoord"
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                            editable={!isPending}
                        />
                    </View>

                    <TouchableOpacity
                        style={[authStyles.button, isPending && authStyles.buttonDisabled]}
                        onPress={handleLogin}
                        disabled={isPending}
                    >
                        <ThemedText style={authStyles.buttonText}>
                            {isPending ? "Laden..." : "Inloggen"}
                        </ThemedText>
                    </TouchableOpacity>

                    <Link href="/(auth)/register" asChild>
                        <TouchableOpacity style={authStyles.linkButton}>
                            <ThemedText style={authStyles.linkText}>
                                Nog geen account? Registreren
                            </ThemedText>
                        </TouchableOpacity>
                    </Link>
                </DefaultView>
            </ScrollView>
        </SafeAreaView>
    );
};

export default Login;
