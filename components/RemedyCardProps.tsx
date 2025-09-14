import React, { useState } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";
import RemedyModal from "./RemedyModal";

interface RemedyCardProps {
    title: string;
    description: string;
    horario: string;
    remedioTomado: boolean;
    onPress?: () => void; // Para o botão "Ver mais"
}

const RemedyCard: React.FC<RemedyCardProps> = ({
    title,
    description,
    horario,
    remedioTomado,
    onPress,
}) => {
    const [modalVisible, setModalVisible] = useState(false);
    return (
        <>
            <View className="flex-row bg-white rounded-2xl shadow-md p-4 m-3 items-center">
                {/* Coluna da imagem + horário */}
                <View className="flex-col gap-5 mr-4">
                    <Image
                        source={{ uri: "https://placehold.co/100x100" }}
                        className="w-24 h-24 rounded-xl"
                        resizeMode="cover"
                    />

                </View>

                {/* Conteúdo do card */}
                <View className="flex-1">
                    <Text className="text-lg font-bold text-gray-800 mb-2">{title}</Text>

                    <View className="bg-gray-100 rounded-lg mb-3 p-2">
                        <Text className="text-gray-700 text-sm">{description}</Text>
                    </View>

                    <View className="flex-row items-center">
                        {/* Status dinâmico */}
                        <View className="flex-1 mr-2">
                            <View
                                className={`px-4 py-2 rounded-[10px] ${remedioTomado ? "bg-green-500" : "bg-red-500"
                                    }`}
                            >
                                <Text className="text-white font-bold text-center">
                                    {remedioTomado ? "OK" : "NOT"}
                                </Text>
                            </View>
                        </View>

                        <TouchableOpacity
                            className="bg-blue-500 px-4 py-2 rounded-[10px]"
                            onPress={onPress}
                        >
                            <TouchableOpacity
                                className="bg-blue-500 px-4  rounded-[10px]"
                                onPress={() => setModalVisible(true)}
                            >
                                <Text className="text-white text-center font-semibold">
                                    Ver mais
                                </Text>
                            </TouchableOpacity>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
            {/* Modal do remédio */}
            <RemedyModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                title={title}
                description={description}
            />
        </>
    );
};

export default RemedyCard;
