import { Colors, Spacing } from "@style/theme";
import { StyleSheet } from "react-native";

export const topicStyles = StyleSheet.create({
    sectionTitle: {
        marginBottom: Spacing.md,
    },
    emptyState: {
        alignItems: "center",
        paddingVertical: Spacing.xl,
    },
    emptyText: {
        marginTop: Spacing.md,
    },
    quizList: {
        gap: Spacing.md,
    },
    quizCard: {
        backgroundColor: Colors.white,
        borderRadius: 12,
        padding: Spacing.md,
        flexDirection: "row",
        alignItems: "center",
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    quizCardContent: {
        flex: 1,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
    },
    quizInfo: {
        flex: 1,
        marginRight: Spacing.md,
    },
    quizTitle: {
        fontSize: 16,
    },
    quizDescription: {
        fontSize: 14,
        marginTop: 4,
    },
    levelBadge: {
        paddingHorizontal: Spacing.sm,
        paddingVertical: Spacing.xs,
        borderRadius: 8,
    },
    levelText: {
        color: Colors.white,
        fontSize: 12,
        fontWeight: "600",
    },
});