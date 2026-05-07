import ThemedText from "@design/Typography/ThemedText";
import { Colors } from "@style/theme";
import { StyleSheet } from "react-native";

type Props = {
    error: unknown;
};

const ErrorMessage = ({ error }: Props) => {
    if (error) {
        const message = error instanceof Error ? error.message : JSON.stringify(error);
        return <ThemedText style={styles.text}>{message}</ThemedText>;
    }
    return null;
};

const styles = StyleSheet.create({
    text: {
        color: Colors.error["500"],
        textAlign: "center",
    },
});

export default ErrorMessage;