import { supabase } from "@core/supabase/api";

export type Result = {
    id: string;
    user_id: string;
    quiz_id: string;
    score: number;
    created_at: string;
};

export const saveResult = async (quizId: string, userId: string, score: number) => {
    const { data, error } = await supabase
        .from("Results")
        .insert({
            user_id: userId,
            quiz_id: quizId,
            score: score,
        })
        .select()
        .single();

    if (error) throw error;
    return data;
};

export const hasPlayedQuiz = async (quizId: string, userId: string): Promise<{ played: boolean; score?: number }> => {
    const { data, error } = await supabase
        .from("Results")
        .select("score")
        .eq("user_id", userId)
        .eq("quiz_id", quizId)
        .order("created_at", { ascending: false })
        .limit(1);

    if (error) throw error;

    if (data && data.length > 0) {
        return { played: true, score: data[0].score };
    }
    return { played: false };
};

export const getUserResults = async (userId: string) => {
    const { data, error } = await supabase
        .from("Results")
        .select("*, Quizzes(*)")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

    if (error) throw error;
    return data;
};

export const getLeaderboard = async () => {
    const { data, error } = await supabase
        .from("Users")
        .select("id, nickname, first_name, last_name, avatar_url, points")
        .order("points", { ascending: false })
        .limit(10);

    if (error) throw error;
    return data;
};

export const updateUserPoints = async (userId: string, pointsToAdd: number) => {
    const { data: user, error: fetchError } = await supabase
        .from("Users")
        .select("points")
        .eq("id", userId)
        .single();

    if (fetchError) throw fetchError;

    const currentPoints = user?.points || 0;
    const newPoints = currentPoints + pointsToAdd;

    const { error: updateError } = await supabase
        .from("Users")
        .update({ points: newPoints })
        .eq("id", userId);

    if (updateError) throw updateError;
    return newPoints;
};
