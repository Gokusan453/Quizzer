import { supabase } from "@core/supabase/api";
import { Question } from "@core/supabase/database.types";

export const getQuestionsByQuiz = async (quizId: string): Promise<Question[]> => {
    const { data } = await supabase
        .from("Questions")
        .select("*")
        .eq("quiz_id", quizId)
        .throwOnError();

    return data || [];
};
