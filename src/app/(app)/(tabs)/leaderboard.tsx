import { getLeaderboard } from "@core/modules/results/api.results";
import ThemedText from "@design/Typography/ThemedText";
import DefaultView from "@design/View/DefaultView";
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { leaderboardStyles } from "@style/leaderboard.styling";
import { Colors } from "@style/theme";
import { useQuery } from "@tanstack/react-query";
import { MotiView } from "moti";
import { useCallback, useState } from "react";
import { FlatList, Image, View } from "react-native";

type LeaderboardUser = {
  id: string;
  nickname: string | null;
  first_name: string | null;
  last_name: string | null;
  avatar_url: string | null;
  points: number | null;
};

const Leaderboard = () => {
  const [animationKey, setAnimationKey] = useState(0);

  const { data: users, isLoading } = useQuery({
    queryKey: ["leaderboard"],
    queryFn: getLeaderboard,
  });

  useFocusEffect(
    useCallback(() => {
      setAnimationKey((prev) => prev + 1);
    }, [])
  );

  const getDisplayName = (user: LeaderboardUser) => {
    if (user.nickname) return user.nickname;
    const name = [user.first_name, user.last_name].filter(Boolean).join(" ");
    return name || "Anoniem";
  };

  const renderAvatar = (user: LeaderboardUser) => {
    if (user.avatar_url) {
      return (
        <Image
          source={{ uri: user.avatar_url }}
          style={{ width: 40, height: 40, borderRadius: 20 }}
        />
      );
    }
    return <Ionicons name="person" size={20} color={Colors.gray[400]} />;
  };

  const renderListItem = ({ item, index }: { item: LeaderboardUser; index: number }) => {
    return (
      <MotiView
        key={`${item.id}-${animationKey}`}
        from={{ opacity: 0, translateY: 20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{
          type: "timing",
          duration: 400,
          delay: index * 100,
        }}
      >
        <View style={leaderboardStyles.listItem}>
          <ThemedText style={leaderboardStyles.listItemRank}>{index + 1}</ThemedText>
          <View style={leaderboardStyles.listItemAvatar}>
            {renderAvatar(item)}
          </View>
          <View style={leaderboardStyles.listItemInfo}>
            <ThemedText style={leaderboardStyles.listItemName}>
              {getDisplayName(item)}
            </ThemedText>
          </View>
          <ThemedText style={leaderboardStyles.listItemScore}>
            {item.points || 0} pts
          </ThemedText>
        </View>
      </MotiView>
    );
  };

  if (isLoading) {
    return (
      <DefaultView>
        <ThemedText>Laden...</ThemedText>
      </DefaultView>
    );
  }

  return (
    <DefaultView>
      <View style={leaderboardStyles.header}>
        <Ionicons name="trophy" size={48} color={Colors.warning[500]} />
        <ThemedText style={leaderboardStyles.headerTitle}>Leaderboard</ThemedText>
      </View>

      <FlatList
        data={users}
        renderItem={renderListItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={leaderboardStyles.listContainer}
        ListEmptyComponent={
          <ThemedText style={leaderboardStyles.emptyText}>
            Geen scores gevonden
          </ThemedText>
        }
      />
    </DefaultView>
  );
};

export default Leaderboard;