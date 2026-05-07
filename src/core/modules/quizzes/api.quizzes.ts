import { supabase } from "@core/supabase/api";
import { Quiz } from "@core/supabase/database.types";

export const getQuizzesByTopic = async (topicId: string): Promise<Quiz[]> => {
    const { data } = await supabase
        .from("Quizzes")
        .select("*")
        .eq("topic_id", topicId)
        .order("level")
        .throwOnError();

    return data || [];
};

export const getQuizById = async (id: string): Promise<Quiz | null> => {
    const { data } = await supabase
        .from("Quizzes")
        .select("*")
        .eq("id", id)
        .single()
        .throwOnError();

    return data;
};
