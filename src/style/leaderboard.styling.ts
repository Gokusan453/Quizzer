import { StyleSheet } from "react-native";
import { Colors, Spacing } from "./theme";

export const leaderboardStyles = StyleSheet.create({
    header: {
        alignItems: "center",
        marginBottom: Spacing.xl,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: "bold",
        marginTop: Spacing.md,
    },
    listContainer: {
        paddingBottom: Spacing.xl,
    },
    listItem: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: Colors.white,
        padding: Spacing.md,
        borderRadius: 12,
        marginBottom: Spacing.sm,
    },
    listItemRank: {
        width: 30,
        fontSize: 16,
        fontWeight: "600",
        color: Colors.gray[500],
    },
    listItemAvatar: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.gray[200],
        justifyContent: "center",
        alignItems: "center",
        marginRight: Spacing.md,
    },
    listItemInfo: {
        flex: 1,
    },
    listItemName: {
        fontSize: 16,
        fontWeight: "600",
    },
    listItemScore: {
        fontSize: 14,
        fontWeight: "bold",
        color: Colors.primary[500],
    },
    emptyText: {
        textAlign: "center",
        color: Colors.gray[500],
        marginTop: Spacing.xl,
    },
});
