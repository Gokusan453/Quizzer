import ErrorMessage from "@design/Alert/ErrorMessage";
import ThemedText from "@design/Typography/ThemedText";
import DefaultView from "@design/View/DefaultView";
import useAuth from "@functional/auth/useAuth";
import { authStyles } from "@style/auth.styling";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Register = () => {
    const { register } = useAuth();
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [nickname, setNickname] = useState("");
    const [birthDate, setBirthDate] = useState("");

    // Datum dd-mm-jjjj
    const formatBirthDate = (text: string) => {
        const numbers = text.replace(/[^0-9]/g, "");
        let formatted = "";
        if (numbers.length > 0) formatted = numbers.slice(0, 2);
        if (numbers.length > 2) formatted += "-" + numbers.slice(2, 4);
        if (numbers.length > 4) formatted += "-" + numbers.slice(4, 8);
        setBirthDate(formatted);
    };

    const { mutate, error, isPending } = useMutation({
        mutationFn: async () => {
            const result = await register({
                email,
                password,
                firstName,
                lastName,
                nickname,
                birthDate,
            });
            if (result.error) {
                throw result.error;
            }
            return result;
        },
        onSuccess: () => {
            router.replace("/(app)/(tabs)/home");
        },
    });

    const handleRegister = () => {
        mutate();
    };

    return (
        <SafeAreaView style={authStyles.safeArea}>
            <ScrollView keyboardShouldPersistTaps="always">
                <DefaultView>
                    <ThemedText type="title" weight="bold" style={authStyles.titleRegister}>
                        Account aanmaken
                    </ThemedText>

                    {!!error && <ErrorMessage error={error} />}

                    <View style={authStyles.inputContainer}>
                        <ThemedText style={authStyles.label}>Email *</ThemedText>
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
                        <ThemedText style={authStyles.label}>Wachtwoord *</ThemedText>
                        <TextInput
                            style={authStyles.input}
                            placeholder="Wachtwoord"
                            secureTextEntry
                            value={password}
                            onChangeText={setPassword}
                            editable={!isPending}
                        />
                    </View>

                    <View style={authStyles.inputContainer}>
                        <ThemedText style={authStyles.label}>Voornaam</ThemedText>
                        <TextInput
                            style={authStyles.input}
                            placeholder="John"
                            value={firstName}
                            onChangeText={setFirstName}
                            editable={!isPending}
                        />
                    </View>

                    <View style={authStyles.inputContainer}>
                        <ThemedText style={authStyles.label}>Achternaam</ThemedText>
                        <TextInput
                            style={authStyles.input}
                            placeholder="Doe"
                            value={lastName}
                            onChangeText={setLastName}
                            editable={!isPending}
                        />
                    </View>

                    <View style={authStyles.inputContainer}>
                        <ThemedText style={authStyles.label}>Nickname</ThemedText>
                        <TextInput
                            style={authStyles.input}
                            placeholder="johndoe123"
                            autoCapitalize="none"
                            value={nickname}
                            onChangeText={setNickname}
                            editable={!isPending}
                        />
                    </View>

                    <View style={authStyles.inputContainer}>
                        <ThemedText style={authStyles.label}>Geboortedatum</ThemedText>
                        <TextInput
                            style={authStyles.input}
                            placeholder="dd-mm-jjjj"
                            value={birthDate}
                            onChangeText={formatBirthDate}
                            keyboardType="numeric"
                            maxLength={10}
                            editable={!isPending}
                        />
                    </View>

                    <TouchableOpacity
                        style={[authStyles.buttonRegister, isPending && authStyles.buttonDisabled]}
                        onPress={handleRegister}
                        disabled={isPending}
                    >
                        <ThemedText style={authStyles.buttonText}>
                            {isPending ? "Laden..." : "Registreren"}
                        </ThemedText>
                    </TouchableOpacity>
                </DefaultView>
            </ScrollView>
        </SafeAreaView>
    );
};

export default Register;
