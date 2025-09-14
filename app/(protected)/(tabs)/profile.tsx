import ScreenContainer from "@/components/ScreenContainer";
import React, { useState } from "react";
import { Image, Platform, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from "react-native";

// Importando imagem local
const userImageLocal = require("../../../assets/images/Dipirona.png"); // ajuste o caminho conforme sua estrutura de pastas


export default function UserProfileScreen() {
  const [name, setName] = useState("Kaike");
  const [email, setEmail] = useState("kaike@email.com");
  const [phone, setPhone] = useState("123456789");
  const [emailResponsavel, setEmailResponsavel] = useState("teste@email.com");
  const [phoneResponsavel, setPhoneResponsavel] = useState("123123123123");
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [userImage, setUserImage] = useState("https://placehold.co/100x100");

  const handleSave = () => {
    console.log({ name, email, phone, selectedDate, userImage, emailResponsavel, phoneResponsavel });
    alert("Dados salvos!");
  };

  const onChangeDate = (event: any, date?: Date) => {
    setShowDatePicker(Platform.OS === "ios"); // fecha no Android
    if (date) setSelectedDate(date);
  };

  return (
    <ScreenContainer>
      <ScrollView style={styles.container} contentContainerStyle={{ alignItems: "center" }}>
        {/* Foto do usuário */}

        <Text style={styles.title}>Perfil do Usuário</Text>
        <Image source={userImageLocal} style={styles.userImage} />
        {/* Campos de dados */}
        <Text style={styles.label}>Nome:</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} />

        <Text style={styles.label}>Email:</Text>
        <TextInput style={styles.input} value={email} onChangeText={setEmail} keyboardType="email-address" />


        <Text style={styles.label}>Telefone:</Text>
        <TextInput style={styles.input} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

        <Text style={styles.label}>Email Responsavel:</Text>
        <TextInput style={styles.input} value={emailResponsavel} onChangeText={setEmailResponsavel} keyboardType="email-address" />


        <Text style={styles.label}>Telefone Responsavel:</Text>
        <TextInput style={styles.input} value={phoneResponsavel} onChangeText={setPhoneResponsavel} keyboardType="phone-pad" />


        {/* Botão salvar */}
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveText}>Salvar Alterações</Text>
        </TouchableOpacity>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    paddingHorizontal: 20,
    paddingTop: 30,
  },
  userImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  label: {
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 5,
    alignSelf: "flex-start",
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    borderWidth: 1,
    borderColor: "#ccc",
    justifyContent: "center",
  },
  saveButton: {
    marginTop: 30,
    backgroundColor: "#4281e0",
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: "center",
    width: "100%",
  },
  saveText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
