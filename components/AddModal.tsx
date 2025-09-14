import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
    Alert,
    Image,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

interface AddModalProps {
    visible: boolean;
    onClose: () => void;
}

const AddModal: React.FC<AddModalProps> = ({ visible, onClose }) => {
    const [image, setImage] = useState<string | null>(null);
    const [name, setName] = useState("");
    const [functionality, setFunctionality] = useState("");
    const [description, setDescription] = useState("");

    const pickImage = async () => {
        // Pedir permissão para acessar a galeria
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (!permissionResult.granted) {
            Alert.alert("Permissão necessária", "É necessário permitir acesso à galeria.");
            return;
        }

        // Abrir galeria
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    const handleSave = () => {
        console.log({ image, name, functionality, description });
        onClose(); // fecha modal após salvar
    };

    return (
        <Modal transparent={true} visible={visible} animationType="none" onRequestClose={onClose}>
            <View style={styles.overlay}>
                <View style={styles.modalContainer}>
                    <Text style={styles.title}>Adicionar Novo Remédio</Text>

                    {/* Cadastro de imagem */}
                    <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
                        {image ? (
                            <Image source={{ uri: image }} style={styles.selectedImage} />
                        ) : (
                            <Text style={{ color: "#4281e0" }}>Escolher Imagem</Text>
                        )}
                    </TouchableOpacity>

                    {/* Nome do remédio */}
                    <TextInput
                        style={styles.input}
                        placeholder="Nome do remédio"
                        value={name}
                        onChangeText={setName}
                        placeholderTextColor="#4e4e4e"
                    />

                    {/* Funcionalidade */}
                    <TextInput
                        style={styles.input}
                        placeholder="Funcionalidade do remédio"
                        value={functionality}
                        onChangeText={setFunctionality}
                        placeholderTextColor="#4e4e4e"
                    />

                    {/* Descrição */}
                    <TextInput
                        style={[styles.input, { height: 80 }]}
                        placeholder="Descrição do remédio"
                        value={description}
                        placeholderTextColor="#4e4e4e"
                        onChangeText={setDescription}
                        multiline
                    />

                    {/* Botões */}
                    <View style={styles.buttonRow}>
                        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                            <Text style={styles.buttonText}>Salvar</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
                            <Text style={styles.buttonText}>Cancelar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

export default AddModal;

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.3)",
        justifyContent: "center",
        alignItems: "center",
    },
    modalContainer: {
        backgroundColor: "white",
        padding: 20,
        borderRadius: 20,
        width: "85%",
        alignItems: "center",
    },
    title: {
        fontSize: 18,
        fontWeight: "bold",
        marginBottom: 15,
    },
    imagePicker: {
        width: "100%",
        height: 100,
        borderWidth: 1,
        borderColor: "#4281e0",
        borderRadius: 10,
        marginBottom: 12,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
    },
    selectedImage: {
        width: "100%",
        height: "100%",
        borderRadius: 10,
    },
    input: {
        width: "100%",
        borderWidth: 1,
        borderColor: "#ccc",
        borderRadius: 10,
        padding: 10,
        marginBottom: 12,
    },
    buttonRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        marginTop: 10,
    },
    saveButton: {
        flex: 1,
        backgroundColor: "#4281e0",
        paddingVertical: 10,
        marginRight: 5,
        borderRadius: 10,
        alignItems: "center",
    },
    closeButton: {
        flex: 1,
        backgroundColor: "#d1d1d1",
        paddingVertical: 10,
        marginLeft: 5,
        borderRadius: 10,
        alignItems: "center",
    },
    buttonText: {
        color: "#fff",
        fontWeight: "bold",
    },
});
