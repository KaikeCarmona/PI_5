import CardMedicines from '@/components/CardMedicines';
import { StyleSheet, View } from 'react-native';


const name = "kaike"

export default function HomeScreen() {
  return (
    <View style={styles.home_container}>

      {/* Substituir o status por uma variavel de controle que verifique o banco de dados  */}
      <CardMedicines status={true} />
    </View>
  );
}

const styles = StyleSheet.create({
  home_container: {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5",
  }
});
