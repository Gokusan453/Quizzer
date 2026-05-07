import { Colors, Fonts, Spacing } from "@style/theme";
import { StyleSheet } from "react-native";

export const quizStyles = StyleSheet.create({
    container: {
        flex: 1,
    },
    header: {
        marginBottom: Spacing.lg,
    },
    progressContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: Spacing.sm,
    },
    progressText: {
        fontSize: 14,
        color: Colors.gray[600],
    },
    progressBar: {
        height: 8,
        backgroundColor: Colors.gray[200],
        borderRadius: 4,
        overflow: "hidden",
    },
    progressFill: {
        height: "100%",
        backgroundColor: Colors.primary["500"],
        borderRadius: 4,
    },
    timerContainer: {
        alignItems: "center",
        marginBottom: Spacing.lg,
    },
    timerBar: {
        width: "100%",
        height: 6,
        backgroundColor: Colors.gray[200],
        borderRadius: 3,
        overflow: "hidden",
    },
    timerFill: {
        height: "100%",
        borderRadius: 3,
    },
    timerText: {
        marginTop: Spacing.xs,
        fontSize: 14,
        color: Colors.gray[600],
    },
    questionCard: {
        backgroundColor: Colors.white,
        borderRadius: 16,
        padding: Spacing.lg,
        marginBottom: Spacing.lg,
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    questionText: {
        fontSize: 18,
        fontFamily: Fonts.semiBold,
        textAlign: "center",
        lineHeight: 26,
    },
    optionsContainer: {
        gap: Spacing.md,
    },
    optionButton: {
        backgroundColor: Colors.white,
        borderRadius: 12,
        padding: Spacing.md,
        borderWidth: 2,
        borderColor: Colors.gray[200],
    },
    optionButtonSelected: {
        borderColor: Colors.primary["500"],
        backgroundColor: Colors.primary["50"],
    },
    optionButtonCorrect: {
        borderColor: Colors.success["500"],
        backgroundColor: Colors.success["50"],
    },
    optionButtonWrong: {
        borderColor: Colors.error["500"],
        backgroundColor: Colors.error["50"],
    },
    optionText: {
        fontSize: 16,
        textAlign: "center",
    },
    feedbackContainer: {
        alignItems: "center",
        padding: Spacing.lg,
        borderRadius: 12,
        marginTop: Spacing.lg,
    },
    feedbackCorrect: {
        backgroundColor: Colors.success["100"],
    },
    feedbackWrong: {
        backgroundColor: Colors.error["100"],
    },
    feedbackText: {
        fontSize: 18,
        fontFamily: Fonts.bold,
        marginTop: Spacing.sm,
    },
    feedbackPoints: {
        fontSize: 24,
        fontFamily: Fonts.bold,
        color: Colors.primary["600"],
        marginTop: Spacing.xs,
    },
    nextButton: {
        backgroundColor: Colors.primary["500"],
        borderRadius: 12,
        padding: Spacing.md,
        alignItems: "center",
        marginTop: Spacing.lg,
    },
    nextButtonText: {
        color: Colors.white,
        fontSize: 16,
        fontFamily: Fonts.semiBold,
    },
    resultsContainer: {
        alignItems: "center",
        padding: Spacing.xl,
    },
    resultsTitle: {
        fontSize: 28,
        fontFamily: Fonts.bold,
        marginTop: Spacing.lg,
    },
    resultsScore: {
        fontSize: 48,
        fontFamily: Fonts.bold,
        color: Colors.primary["600"],
        marginTop: Spacing.sm,
    },
    resultsSubtitle: {
        fontSize: 16,
        color: Colors.gray[600],
        marginTop: Spacing.sm,
    },
    finishButton: {
        backgroundColor: Colors.primary["500"],
        borderRadius: 12,
        paddingVertical: Spacing.md,
        paddingHorizontal: Spacing.xl,
        marginTop: Spacing.xl,
    },
    finishButtonText: {
        color: Colors.white,
        fontSize: 16,
        fontFamily: Fonts.semiBold,
    },
});
