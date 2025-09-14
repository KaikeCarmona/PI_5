
import ScreenContainer from "@/components/ScreenContainer";
import React from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import "../../../global.css";

export default function Remedies() {
    return (
        <ScreenContainer>
            <View className="bg-white rounded-2xl shadow-md p-4 m-3">
                <Image
                    source={{ uri: "https://placehold.co/100x100" }}
                    className="w-full h-40 rounded-xl mb-3"
                    resizeMode="cover"
                />

                <Text className="text-lg font-bold text-gray-800 mb-1">
                    Chá de Camomila
                </Text>

                <Text className="text-gray-600 text-sm mb-3">
                    Ajuda a relaxar e melhorar o sono.
                </Text>

                <TouchableOpacity className="bg-blue-500 py-2 rounded-xl">
                    <Text className="text-white text-center font-semibold">
                        Ver mais
                    </Text>
                </TouchableOpacity>
            </View>
        </ScreenContainer>
    );
}
