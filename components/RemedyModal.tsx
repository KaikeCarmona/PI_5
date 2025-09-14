import { Feather } from "@expo/vector-icons";
import * as Speech from "expo-speech";
import React from "react";
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface RemedyModalProps {
    visible: boolean;
    onClose: () => void;
    title: string;
    description: string;
}

export default function RemedyModal({ visible, onClose, title, description }: RemedyModalProps) {
    const speakDescription = () => {
        if (!description) return;
        Speech.stop(); // para qualquer fala anterior
        Speech.speak(description, { language: "pt-BR" });
    };
    return (
        <Modal animationType="fade" transparent visible={visible}>
            <View style={styles.overlay}>
                <View style={styles.container}>
                    <Text style={styles.title}>{title}</Text>
                    <Text style={styles.description}>{description}</Text>

                    <View style={styles.buttons}>
                        <TouchableOpacity style={styles.audioButton} onPress={speakDescription}>
                            <Feather name="volume-2" size={20} color="#fff" />
                            <Text style={styles.buttonText}>Ouvir</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                            <Text style={styles.buttonText}>Fechar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)",
        justifyContent: "center",
        alignItems: "center",
    },
    container: {
        width: "85%",
        backgroundColor: "#fff",
        borderRadius: 20,
        padding: 20,
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.25,
        shadowRadius: 10,
        elevation: 10,
    },
    title: {
        fontSize: 20,
        fontWeight: "bold",
        marginBottom: 12,
        textAlign: "center",
    },
    description: {
        fontSize: 16,
        color: "#555",
        marginBottom: 20,
        textAlign: "center",
    },
    buttons: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
    },
    audioButton: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#4281e0",
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 10,
    },
    closeButton: {
        backgroundColor: "#e74c3c",
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 10,
    },
    buttonText: {
        color: "#fff",
        fontWeight: "bold",
        marginLeft: 5,
    },
});
