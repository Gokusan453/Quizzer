import { ImageStyle, StyleSheet, TextStyle, ViewStyle } from "react-native";
import { Colors, Spacing } from "./theme";

type SettingsStyles = {
    userSection: ViewStyle;
    avatarContainer: ViewStyle;
    avatar: ImageStyle;
    avatarEditBadge: ViewStyle;
    userName: TextStyle;
    avatarHint: TextStyle;
    userEmail: TextStyle;
    settingsSection: ViewStyle;
    sectionTitle: TextStyle;
    settingItem: ViewStyle;
    settingInfo: ViewStyle;
    settingLabel: TextStyle;
    settingDescription: TextStyle;
    divider: ViewStyle;
    logoutSection: ViewStyle;
    logoutButton: ViewStyle;
    logoutButtonText: TextStyle;
};

export const settingsStyles: SettingsStyles = StyleSheet.create<SettingsStyles>({
    userSection: {
        backgroundColor: Colors.white,
        borderRadius: 12,
        padding: Spacing.lg,
        marginBottom: Spacing.lg,
        alignItems: "center",
    },
    avatarContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: Colors.gray[200],
        justifyContent: "center",
        alignItems: "center",
        marginBottom: Spacing.md,
        position: "relative",
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
    },
    avatarEditBadge: {
        position: "absolute",
        bottom: 0,
        right: 0,
        backgroundColor: Colors.primary[500],
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: "center",
        alignItems: "center",
        borderWidth: 2,
        borderColor: Colors.white,
    },
    userName: {
        fontSize: 20,
        fontWeight: "600",
        color: Colors.gray[900],
        marginBottom: Spacing.xs,
    },
    avatarHint: {
        fontSize: 12,
        color: Colors.gray[400],
    },
    userEmail: {
        fontSize: 14,
        color: Colors.gray[500],
    },
    settingsSection: {
        backgroundColor: Colors.white,
        borderRadius: 12,
        padding: Spacing.lg,
        marginBottom: Spacing.lg,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: "600",
        color: Colors.gray[500],
        marginBottom: Spacing.md,
        textTransform: "uppercase",
        letterSpacing: 0.5,
    },
    settingItem: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: Spacing.sm,
    },
    settingInfo: {
        flex: 1,
    },
    settingLabel: {
        fontSize: 16,
        fontWeight: "500",
        color: Colors.gray[900],
    },
    settingDescription: {
        fontSize: 13,
        color: Colors.gray[500],
        marginTop: 2,
    },
    divider: {
        height: 1,
        backgroundColor: Colors.gray[200],
        marginVertical: Spacing.sm,
    },
    logoutSection: {
        marginTop: Spacing.md,
    },
    logoutButton: {
        backgroundColor: Colors.primary[500],
        borderRadius: 8,
        padding: Spacing.md,
        alignItems: "center",
    },
    logoutButtonText: {
        color: Colors.white,
        fontWeight: "600",
        fontSize: 16,
    },
});
