import { StyleSheet } from "react-native";
import { Colors, Spacing } from "./theme";

export const authStyles = StyleSheet.create({
    safeArea: {
        flex: 1,
    },
    title: {
        marginTop: Spacing["3xl"],
        marginBottom: Spacing["2xl"],
        textAlign: "center",
    },
    titleRegister: {
        marginBottom: Spacing["2xl"],
    },
    inputContainer: {
        marginBottom: Spacing.md,
    },
    label: {
        marginBottom: Spacing.xs,
        fontWeight: "600",
    },
    input: {
        backgroundColor: Colors.white,
        borderWidth: 1,
        borderColor: Colors.gray[300],
        borderRadius: 8,
        padding: Spacing.md,
        fontSize: 16,
    },
    button: {
        backgroundColor: Colors.primary["500"],
        borderRadius: 8,
        padding: Spacing.md,
        alignItems: "center",
        marginTop: Spacing.md,
    },
    buttonRegister: {
        backgroundColor: Colors.primary["500"],
        borderRadius: 8,
        padding: Spacing.md,
        alignItems: "center",
        marginTop: Spacing.md,
        marginBottom: Spacing.xl,
    },
    buttonDisabled: {
        opacity: 0.6,
    },
    buttonText: {
        color: Colors.white,
        fontWeight: "600",
        fontSize: 16,
    },
    linkButton: {
        marginTop: Spacing.lg,
        alignItems: "center",
    },
    linkText: {
        color: Colors.primary["500"],
    },
});
