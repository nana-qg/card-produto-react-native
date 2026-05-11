import { ScrollView, StyleSheet } from "react-native";
import Card from "../components/Card";

export default function Index() {
  const produto = {
    nome: "X-Burguer",
    calorias: 850,
    preco: 29.90,
  };

  return (
    <ScrollView style={styles.container}>
      <Card
        nome={produto.nome}
        calorias={produto.calorias}
        preco={produto.preco}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    backgroundColor: "#f2f2f2",
  },
});