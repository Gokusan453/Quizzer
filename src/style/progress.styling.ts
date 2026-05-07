import { StyleSheet } from "react-native";
import { Colors, Spacing } from "./theme";

export const progressStyles = StyleSheet.create({
    header: {
        marginBottom: Spacing.lg,
    },
    headerTitle: {
        fontSize: 24,
        fontWeight: "bold",
    },
    headerSubtitle: {
        fontSize: 14,
        color: Colors.gray[500],
        marginTop: Spacing.xs,
    },
    topicCard: {
        backgroundColor: Colors.white,
        borderRadius: 12,
        padding: Spacing.lg,
        marginBottom: Spacing.md,
    },
    topicHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: Spacing.sm,
    },
    topicName: {
        fontSize: 18,
        fontWeight: "600",
    },
    topicPercentage: {
        fontSize: 16,
        fontWeight: "bold",
        color: Colors.primary[500],
    },
    progressBarContainer: {
        height: 8,
        backgroundColor: Colors.gray[200],
        borderRadius: 4,
        overflow: "hidden",
    },
    progressBar: {
        height: "100%",
        backgroundColor: Colors.primary[500],
        borderRadius: 4,
    },
    progressInfo: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: Spacing.sm,
    },
    progressText: {
        fontSize: 12,
        color: Colors.gray[500],
    },
    emptyText: {
        textAlign: "center",
        color: Colors.gray[500],
        marginTop: Spacing.xl,
    },
});
