import { Colors, Fonts, Spacing } from "@style/theme";
import { StyleSheet } from "react-native";

export const homeStyles = StyleSheet.create({
    title: {
        marginBottom: Spacing.lg,
    },
    listContent: {
        gap: Spacing.md,
    },
    card: {
        backgroundColor: Colors.white,
        borderRadius: 12,
        padding: Spacing.md,
        borderLeftWidth: 4,
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    cardContent: {
        flexDirection: "row",
        alignItems: "center",
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: 12,
        justifyContent: "center",
        alignItems: "center",
        marginRight: Spacing.md,
    },
    textContainer: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 16,
        fontFamily: Fonts.semiBold,
    },
    cardDescription: {
        fontSize: 14,
        marginTop: 4,
    },
});
