import { getQuizzesByTopic } from "@core/modules/quizzes/api.quizzes";
import { getUserResults } from "@core/modules/results/api.results";
import { getTopicById } from "@core/modules/topics/api.topics";
import ThemedText from "@design/Typography/ThemedText";
import DefaultView from "@design/View/DefaultView";
import { Ionicons } from "@expo/vector-icons";
import useAuth from "@functional/auth/useAuth";
import { Colors } from "@style/theme";
import { topicStyles } from "@style/topic.styling";
import { useQuery } from "@tanstack/react-query";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { MotiView } from "moti";
import { FlatList, TouchableOpacity, View } from "react-native";

const getLevelColor = (level: string) => {
    switch (level) {
        case "easy":
            return Colors.success["500"];
        case "medium":
            return Colors.warning["500"];
        case "hard":
            return Colors.error["500"];
        default:
            return Colors.primary["500"];
    }
};

const getLevelLabel = (level: string) => {
    switch (level) {
        case "easy":
            return "Makkelijk";
        case "medium":
            return "Gemiddeld";
        case "hard":
            return "Moeilijk";
        default:
            return level;
    }
};

const TopicDetail = () => {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { user } = useAuth();

    const { data: topic } = useQuery({
        queryKey: ["topic", id],
        queryFn: () => getTopicById(id!),
        enabled: !!id,
    });

    const { data: quizzes, isLoading } = useQuery({
        queryKey: ["quizzes", id],
        queryFn: () => getQuizzesByTopic(id!),
        enabled: !!id,
    });

    const { data: userResults } = useQuery({
        queryKey: ["userResults", user?.id],
        queryFn: () => getUserResults(user!.id),
        enabled: !!user,
    });

    const scoresMap = new Map<string, number>();
    userResults?.forEach((result: { quiz_id: string; score: number }) => {
        const current = scoresMap.get(result.quiz_id) || 0;
        if (result.score > current) {
            scoresMap.set(result.quiz_id, result.score);
        }
    });

    if (!id) {
        return (
            <DefaultView>
                <ThemedText>Geen topic gevonden</ThemedText>
            </DefaultView>
        );
    }

    return (
        <>
            <Stack.Screen options={{ title: topic?.name || "Laden..." }} />
            <DefaultView>
                <ThemedText type="subtitle" weight="bold" style={topicStyles.sectionTitle}>
                    Quizzen
                </ThemedText>

                {isLoading ? (
                    <View style={topicStyles.emptyState}>
                        <ThemedText color="light">Laden...</ThemedText>
                    </View>
                ) : quizzes && quizzes.length > 0 ? (
                    <FlatList
                        data={quizzes}
                        keyExtractor={(item) => item.id}
                        renderItem={({ item, index }) => {
                            const highScore = scoresMap.get(item.id);
                            const hasPlayed = highScore !== undefined;

                            return (
                                <MotiView
                                    from={{ opacity: 0, translateX: 30 }}
                                    animate={{ opacity: 1, translateX: 0 }}
                                    transition={{
                                        type: "timing",
                                        duration: 400,
                                        delay: index * 100,
                                    }}
                                >
                                    <TouchableOpacity
                                        style={topicStyles.quizCard}
                                        onPress={() => router.push(`/(app)/quiz/${item.id}`)}
                                        activeOpacity={0.7}
                                    >
                                        <View style={topicStyles.quizCardContent}>
                                            <View style={topicStyles.quizInfo}>
                                                <ThemedText weight="bold" style={topicStyles.quizTitle}>
                                                    {item.title}
                                                </ThemedText>
                                                <ThemedText color="light" style={topicStyles.quizDescription}>
                                                    {hasPlayed
                                                        ? `Score: ${highScore} pts ✓`
                                                        : "Nog niet gespeeld"}
                                                </ThemedText>
                                            </View>
                                            <View style={[topicStyles.levelBadge, { backgroundColor: getLevelColor(item.level) }]}>
                                                <ThemedText style={topicStyles.levelText}>
                                                    {getLevelLabel(item.level)}
                                                </ThemedText>
                                            </View>
                                        </View>
                                        <Ionicons name="chevron-forward" size={20} color={Colors.gray[400]} />
                                    </TouchableOpacity>
                                </MotiView>
                            );
                        }}
                        contentContainerStyle={topicStyles.quizList}
                    />
                ) : (
                    <View style={topicStyles.emptyState}>
                        <Ionicons name="help-circle-outline" size={48} color={Colors.gray[400]} />
                        <ThemedText color="light" style={topicStyles.emptyText}>
                            Nog geen quizzen beschikbaar
                        </ThemedText>
                    </View>
                )}
            </DefaultView>
        </>
    );
};

export default TopicDetail;