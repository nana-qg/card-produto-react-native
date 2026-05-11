import { Image, StyleSheet, Text, View } from "react-native";

interface CardProps {
  nome: string;
  calorias: number;
  preco: number;
}

export default function Card({
  nome,
  calorias,
  preco,
}: CardProps) {
  return (
    <View style={styles.card}>
      <Image
        source={require("../assets/images/hamburguer.jpg")}
        style={styles.poster}
      />

      <View style={styles.info}>
        <Text style={styles.title}>{nome}</Text>

        <Text style={styles.calorias}>
          {calorias} kcal
        </Text>

        <Text style={styles.preco}>
          R$ {preco}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    margin: 20,
    overflow: "hidden",
    elevation: 5,
  },

  poster: {
    width: "100%",
    height: 200,
  },

  info: {
    padding: 15,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
  },

  calorias: {
    fontSize: 16,
    color: "gray",
    marginTop: 5,
  },

  preco: {
    fontSize: 18,
    color: "green",
    marginTop: 10,
    fontWeight: "bold",
  },
});