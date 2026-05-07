import { changeAvatar } from "@core/modules/avatar/api.avatar";
import ThemedText from "@design/Typography/ThemedText";
import DefaultView from "@design/View/DefaultView";
import { Ionicons } from "@expo/vector-icons";
import useAuth from "@functional/auth/useAuth";
import { useMusic } from "@functional/music/MusicProvider";
import useSettings from "@functional/settings/useSettings";
import { useFocusEffect } from "@react-navigation/native";
import { settingsStyles } from "@style/settings.styling";
import { Colors } from "@style/theme";
import { useQueryClient } from "@tanstack/react-query";
import { useRouter } from "expo-router";
import { MotiView } from "moti";
import { useCallback, useState } from "react";
import { ActivityIndicator, Alert, Image, ScrollView, Switch, TouchableOpacity, View } from "react-native";

const Settings = () => {
  const { user, profile, logout } = useAuth();
  const router = useRouter();
  const queryClient = useQueryClient();
  const { settings, updateSoundSetting, updateVibrationSetting, isLoading } = useSettings();
  const { isPlaying, toggleMusic } = useMusic();
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [animationKey, setAnimationKey] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setAnimationKey((prev) => prev + 1);
    }, [])
  );

  const handleLogout = async () => {
    await logout();
    router.replace("/(auth)/login");
  };

  const handleChangeAvatar = async () => {
    if (!user?.id) return;

    try {
      setUploadingAvatar(true);
      const newAvatarUrl = await changeAvatar(user.id);
      if (newAvatarUrl) {
        setAvatarUrl(newAvatarUrl);
        queryClient.invalidateQueries({ queryKey: ["leaderboard"] });
      }
    } catch (error) {
      Alert.alert("Fout", "Kon avatar niet uploaden");
    } finally {
      setUploadingAvatar(false);
    }
  };

  const displayName = profile?.nickname ||
    [profile?.first_name, profile?.last_name].filter(Boolean).join(" ") ||
    "Gebruiker";

  const currentAvatarUrl = avatarUrl || profile?.avatar_url;

  return (
    <DefaultView>
      <ScrollView showsVerticalScrollIndicator={false}>
        <MotiView
          key={`user-${animationKey}`}
          from={{ opacity: 0, translateY: 20 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{ type: "timing", duration: 400, delay: 0 }}
        >
          <View style={settingsStyles.userSection}>
            <TouchableOpacity
              style={settingsStyles.avatarContainer}
              onPress={handleChangeAvatar}
              disabled={uploadingAvatar}
            >
              {uploadingAvatar ? (
                <ActivityIndicator size="large" color={Colors.primary[500]} />
              ) : currentAvatarUrl ? (
                <Image
                  source={{ uri: currentAvatarUrl }}
                  style={settingsStyles.avatar}
                />
              ) : (
                <Ionicons name="person" size={40} color={Colors.gray[400]} />
              )}
              <View style={settingsStyles.avatarEditBadge}>
                <Ionicons name="camera" size={14} color={Colors.white} />
              </View>
            </TouchableOpacity>
            <ThemedText style={settingsStyles.userName}>{displayName}</ThemedText>
            <ThemedText style={settingsStyles.avatarHint}>Tik om avatar te wijzigen</ThemedText>

            <TouchableOpacity
              style={{
                backgroundColor: Colors.primary[500],
                paddingHorizontal: 20,
                paddingVertical: 10,
                borderRadius: 8,
                marginTop: 12,
              }}
              onPress={() => router.push("/(app)/edit-profile")}
            >
              <ThemedText style={{ color: Colors.white, fontWeight: "600" }}>
                Pas profiel aan
              </ThemedText>
            </TouchableOpacity>
          </View>
        </MotiView>

      <MotiView
        key={`settings-${animationKey}`}
        from={{ opacity: 0, translateY: 20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 400, delay: 100 }}
      >
        <View style={settingsStyles.settingsSection}>

          <View style={settingsStyles.settingItem}>
            <View style={settingsStyles.settingInfo}>
              <ThemedText style={settingsStyles.settingLabel}>Geluid</ThemedText>
              <ThemedText style={settingsStyles.settingDescription}>
                Geluidseffecten aan/uit
              </ThemedText>
            </View>
            <Switch
              value={settings.soundEnabled}
              onValueChange={updateSoundSetting}
              trackColor={{
                false: Colors.gray[300],
                true: Colors.primary[500],
              }}
              thumbColor={Colors.white}
              disabled={isLoading}
            />
          </View>

          <View style={settingsStyles.divider} />

          <View style={settingsStyles.settingItem}>
            <View style={settingsStyles.settingInfo}>
              <ThemedText style={settingsStyles.settingLabel}>Trillen</ThemedText>
              <ThemedText style={settingsStyles.settingDescription}>
                Haptische feedback aan/uit
              </ThemedText>
            </View>
            <Switch
              value={settings.vibrationEnabled}
              onValueChange={updateVibrationSetting}
              trackColor={{
                false: Colors.gray[300],
                true: Colors.primary[500],
              }}
              thumbColor={Colors.white}
              disabled={isLoading}
            />
          </View>

          <View style={settingsStyles.divider} />

          <View style={settingsStyles.settingItem}>
            <View style={settingsStyles.settingInfo}>
              <ThemedText style={settingsStyles.settingLabel}>Muziek</ThemedText>
              <ThemedText style={settingsStyles.settingDescription}>
                Achtergrondmuziek aan/uit
              </ThemedText>
            </View>
            <Switch
              value={isPlaying}
              onValueChange={toggleMusic}
              trackColor={{
                false: Colors.gray[300],
                true: Colors.primary[500],
              }}
              thumbColor={Colors.white}
            />
          </View>
        </View>
      </MotiView>

      <MotiView
        key={`logout-${animationKey}`}
        from={{ opacity: 0, translateY: 20 }}
        animate={{ opacity: 1, translateY: 0 }}
        transition={{ type: "timing", duration: 400, delay: 200 }}
      >
        <View style={settingsStyles.logoutSection}>
          <TouchableOpacity
            style={settingsStyles.logoutButton}
            onPress={handleLogout}
          >
            <ThemedText style={settingsStyles.logoutButtonText}>
              Afmelden
            </ThemedText>
          </TouchableOpacity>
        </View>
      </MotiView>
      </ScrollView>
    </DefaultView>
  );
};

export default Settings;