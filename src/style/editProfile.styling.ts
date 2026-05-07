import { StyleSheet } from "react-native";
import { Colors, Spacing } from "./theme";

export const editProfileStyles = StyleSheet.create({
    title: {
        marginBottom: Spacing.xl,
    },
    form: {
        gap: Spacing.md,
    },
    inputGroup: {
        marginBottom: Spacing.md,
    },
    label: {
        fontSize: 14,
        color: Colors.gray[600],
        marginBottom: Spacing.xs,
    },
    input: {
        backgroundColor: Colors.white,
        borderRadius: 8,
        padding: Spacing.md,
        fontSize: 16,
        borderWidth: 1,
        borderColor: Colors.gray[300],
    },
    saveButton: {
        backgroundColor: Colors.primary[500],
        padding: Spacing.md,
        borderRadius: 8,
        alignItems: "center",
        marginTop: Spacing.xl,
    },
    saveButtonDisabled: {
        opacity: 0.6,
    },
    saveButtonText: {
        color: Colors.white,
        fontWeight: "600",
        fontSize: 16,
    },
});
