import { supabase } from "@core/supabase/api";
import { Topic } from "@core/supabase/database.types";

export const getTopics = async (): Promise<Topic[]> => {
    const { data, error } = await supabase
        .from("Topics")
        .select("*")
        .order("name")
        .throwOnError();

    return data || [];
};

export const getTopicById = async (id: string): Promise<Topic | null> => {
    const { data } = await supabase
        .from("Topics")
        .select("*")
        .eq("id", id)
        .single()
        .throwOnError();

    return data;
};