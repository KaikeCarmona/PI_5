import ScreenContainer from "@/components/ScreenContainer";
import React, { useState } from "react";
import { ScrollView, View } from "react-native";
import AddModal from "../../../components/AddModal";
import FloatingButton from "../../../components/FloatingButton";
import RemedyCard from "../../../components/RemedyCardProps";
import "../../../global.css";


export default function HomeScreen() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <ScreenContainer>
      <View style={{ flex: 1, backgroundColor: "#f2f2f2" }}>
        <ScrollView>
          <RemedyCard
            title="Chá de Camomila"
            description="Ajuda a relaxar e melhorar o sono."
            horario="15:30"
            remedioTomado={false}
            onPress={() => console.log("Ver mais clicado")}
          />

          <RemedyCard
            title="Vitamina C"
            description="Fortalece o sistema imunológico."
            horario="09:00"
            remedioTomado={true}
            onPress={() => console.log("Ver mais Vitamina C")}
          />
        </ScrollView>

        {/* Botão flutuante no canto inferior esquerdo */}
        <FloatingButton onPress={() => setModalVisible(true)} />

        {/* Modal */}
        <AddModal visible={modalVisible} onClose={() => setModalVisible(false)} />
      </View>
    </ScreenContainer>
  );
}
