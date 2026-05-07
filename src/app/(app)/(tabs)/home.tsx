import { getTopicsProgress, TopicProgress } from "@core/modules/progress/api.progress";
import { getTopics } from "@core/modules/topics/api.topics";
import ThemedText from "@design/Typography/ThemedText";
import DefaultView from "@design/View/DefaultView";
import { Ionicons } from "@expo/vector-icons";
import useAuth from "@functional/auth/useAuth";
import { useFocusEffect } from "@react-navigation/native";
import { homeStyles } from "@style/home.styling";
import { Colors } from "@style/theme";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { MotiView } from "moti";
import { useCallback, useState } from "react";
import { FlatList, TouchableOpacity, View } from "react-native";

const HomeScreen = () => {
  const router = useRouter();
  const { user } = useAuth();
  const [animationKey, setAnimationKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setAnimationKey((prev) => prev + 1);
    }, [])
  );

  const { data: topics, isLoading: loadingTopics } = useQuery({
    queryKey: ["topics"],
    queryFn: getTopics,
  });

  const { data: progress } = useQuery({
    queryKey: ["progress", user?.id],
    queryFn: () => getTopicsProgress(user!.id),
    enabled: !!user,
  });

  const progressMap = new Map<string, TopicProgress>();
  progress?.forEach(p => progressMap.set(p.id, p));

  if (loadingTopics) {
    return (
      <DefaultView>
        <ThemedText>Laden...</ThemedText>
      </DefaultView>
    );
  }

  return (
    <DefaultView>
      <ThemedText type="title" weight="bold" style={homeStyles.title}>
        Vakken
      </ThemedText>

      <FlatList
        data={topics}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => {
          const topicProgress = progressMap.get(item.id);
          const completed = topicProgress?.completedQuizzes || 0;
          const total = topicProgress?.totalQuizzes || 0;

          return (
            <MotiView
              key={`${item.id}-${animationKey}`}
              from={{ opacity: 0, translateX: 30 }}
              animate={{ opacity: 1, translateX: 0 }}
              transition={{
                type: "timing",
                duration: 400,
                delay: index * 100,
              }}
            >
              <TouchableOpacity
                style={[homeStyles.card, { borderLeftColor: item.color || Colors.primary["500"] }]}
                onPress={() => router.push(`/(app)/topics/${item.id}`)}
                activeOpacity={0.7}
              >
                <View style={homeStyles.cardContent}>
                  <View style={[homeStyles.iconContainer, { backgroundColor: item.color || Colors.primary["500"] }]}>
                    <Ionicons
                      name={(item.icon as any) || "book"}
                      size={24}
                      color={Colors.white}
                    />
                  </View>
                  <View style={homeStyles.textContainer}>
                    <ThemedText weight="bold" style={homeStyles.cardTitle}>
                      {item.name}
                    </ThemedText>
                    <ThemedText color="light" style={homeStyles.cardDescription}>
                      {completed}/{total} quizzes ({topicProgress?.percentage || 0}%)
                    </ThemedText>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color={Colors.gray[400]}
                  />
                </View>
              </TouchableOpacity>
            </MotiView>
          );
        }}
        contentContainerStyle={homeStyles.listContent}
      />
    </DefaultView>
  );
};

export default HomeScreen;