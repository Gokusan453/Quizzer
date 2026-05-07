import { supabase } from "@core/supabase/api";
import * as ImagePicker from "expo-image-picker";

export const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
        throw new Error("Toegang tot foto's geweigerd. Ga naar instellingen om toegang te geven.");
    }

    const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.5,
    });

    if (result.canceled) {
        return null;
    }

    return result.assets[0];
};

export const uploadAvatar = async (userId: string, imageUri: string) => {
    const fileName = `${userId}-${Date.now()}.jpg`;

    const response = await fetch(imageUri);
    const blob = await response.blob();

    const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = () => {
            const result = reader.result as string;
            const base64Data = result.split(",")[1];
            resolve(base64Data);
        };
        reader.readAsDataURL(blob);
    });

    const binaryString = atob(base64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }

    const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(fileName, bytes, {
            contentType: "image/jpeg",
            upsert: true,
        });

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
        .from("avatars")
        .getPublicUrl(fileName);

    return data.publicUrl;
};

export const updateAvatarUrl = async (userId: string, avatarUrl: string) => {
    const { error } = await supabase
        .from("Users")
        .update({ avatar_url: avatarUrl })
        .eq("id", userId);

    if (error) throw error;
};

export const changeAvatar = async (userId: string) => {
    const image = await pickImage();
    if (!image) return null;

    const avatarUrl = await uploadAvatar(userId, image.uri);
    await updateAvatarUrl(userId, avatarUrl);

    return avatarUrl;
};
