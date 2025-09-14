// components/ScreenContainer.tsx
import React from "react";
import { StyleSheet, View } from "react-native";

interface ScreenContainerProps {
    children: React.ReactNode;
}

export default function ScreenContainer({ children }: ScreenContainerProps) {
    return <View style={styles.container}>{children}</View>;
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        marginTop: 48, // 2rem ≈ 32px
        paddingHorizontal: 20, // opcional
    },
});
