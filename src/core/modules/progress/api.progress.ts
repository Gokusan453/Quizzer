import { supabase } from "@core/supabase/api";

export type TopicProgress = {
    id: string;
    name: string;
    totalQuizzes: number;
    completedQuizzes: number;
    percentage: number;
};

export const getTopicsProgress = async (userId: string): Promise<TopicProgress[]> => {
    const { data: topics, error: topicsError } = await supabase
        .from("Topics")
        .select("id, name");

    if (topicsError) throw topicsError;
    if (!topics) return [];

    const { data: quizzes, error: quizzesError } = await supabase
        .from("Quizzes")
        .select("id, topic_id");

    if (quizzesError) throw quizzesError;

    const { data: results, error: resultsError } = await supabase
        .from("Results")
        .select("quiz_id")
        .eq("user_id", userId);

    if (resultsError) throw resultsError;

    const completedQuizIds = new Set(results?.map(r => r.quiz_id) || []);

    const topicsProgress: TopicProgress[] = topics.map(topic => {
        const topicQuizzes = quizzes?.filter(q => q.topic_id === topic.id) || [];
        const totalQuizzes = topicQuizzes.length;
        const completedQuizzes = topicQuizzes.filter(q => completedQuizIds.has(q.id)).length;
        const percentage = totalQuizzes > 0 ? Math.round((completedQuizzes / totalQuizzes) * 100) : 0;

        return {
            id: topic.id,
            name: topic.name,
            totalQuizzes,
            completedQuizzes,
            percentage,
        };
    });

    return topicsProgress;
};
