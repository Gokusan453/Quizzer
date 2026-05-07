import { supabase } from "@core/supabase/api";

export type ProfileUpdateData = {
    first_name?: string;
    last_name?: string;
    nickname?: string;
    birthdate?: string;
};

// Update user profile
export const updateProfile = async (userId: string, data: ProfileUpdateData) => {
    const { error } = await supabase
        .from("Users")
        .update(data)
        .eq("id", userId);

    if (error) throw error;
};

// Get user profile
export const getProfile = async (userId: string) => {
    const { data, error } = await supabase
        .from("Users")
        .select("*")
        .eq("id", userId)
        .single();

    if (error) throw error;
    return data;
};
