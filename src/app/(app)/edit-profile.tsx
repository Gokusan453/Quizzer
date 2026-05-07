import ThemedText from "@design/Typography/ThemedText";
import DefaultView from "@design/View/DefaultView";
import useAuth from "@functional/auth/useAuth";
import { editProfileStyles } from "@style/editProfile.styling";
import { Colors } from "@style/theme";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { Controller, useForm } from "react-hook-form";
import {
    ActivityIndicator,
    Alert,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

type ProfileFormData = {
    firstName: string;
    lastName: string;
    nickname: string;
};

const EditProfile = () => {
    const { profile, updateProfile } = useAuth();
    const router = useRouter();
    const queryClient = useQueryClient();

    const { control, handleSubmit, formState: { isSubmitting } } = useForm<ProfileFormData>({
        defaultValues: {
            firstName: profile?.first_name || "",
            lastName: profile?.last_name || "",
            nickname: profile?.nickname || "",
        },
    });

    const onSubmit = async (data: ProfileFormData) => {
        try {
            const { error } = await updateProfile({
                first_name: data.firstName.trim() || undefined,
                last_name: data.lastName.trim() || undefined,
                nickname: data.nickname.trim() || undefined,
            });

            if (error) throw error;

            queryClient.invalidateQueries({ queryKey: ["leaderboard"] });

            Alert.alert("Succes", "Profiel bijgewerkt!");
            router.back();
        } catch (error) {
            Alert.alert("Fout", "Kon profiel niet bijwerken");
        }
    };

    return (
        <DefaultView>
            <ThemedText type="title" weight="bold" style={editProfileStyles.title}>
                Profiel bewerken
            </ThemedText>

            <View style={editProfileStyles.form}>
                <View style={editProfileStyles.inputGroup}>
                    <ThemedText style={editProfileStyles.label}>Voornaam</ThemedText>
                    <Controller
                        control={control}
                        name="firstName"
                        render={({ field: { onChange, value } }) => (
                            <TextInput
                                style={editProfileStyles.input}
                                value={value}
                                onChangeText={onChange}
                                placeholder="Voornaam"
                                placeholderTextColor={Colors.gray[400]}
                            />
                        )}
                    />
                </View>

                <View style={editProfileStyles.inputGroup}>
                    <ThemedText style={editProfileStyles.label}>Achternaam</ThemedText>
                    <Controller
                        control={control}
                        name="lastName"
                        render={({ field: { onChange, value } }) => (
                            <TextInput
                                style={editProfileStyles.input}
                                value={value}
                                onChangeText={onChange}
                                placeholder="Achternaam"
                                placeholderTextColor={Colors.gray[400]}
                            />
                        )}
                    />
                </View>

                <View style={editProfileStyles.inputGroup}>
                    <ThemedText style={editProfileStyles.label}>Nickname</ThemedText>
                    <Controller
                        control={control}
                        name="nickname"
                        render={({ field: { onChange, value } }) => (
                            <TextInput
                                style={editProfileStyles.input}
                                value={value}
                                onChangeText={onChange}
                                placeholder="Nickname"
                                placeholderTextColor={Colors.gray[400]}
                            />
                        )}
                    />
                </View>
            </View>

            <TouchableOpacity
                style={[editProfileStyles.saveButton, isSubmitting && editProfileStyles.saveButtonDisabled]}
                onPress={handleSubmit(onSubmit)}
                disabled={isSubmitting}
            >
                {isSubmitting ? (
                    <ActivityIndicator color={Colors.white} />
                ) : (
                    <ThemedText style={editProfileStyles.saveButtonText}>Opslaan</ThemedText>
                )}
            </TouchableOpacity>
        </DefaultView>
    );
};

export default EditProfile;
