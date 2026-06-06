import {
  View,
  Text,
  Image,
  StyleSheet,
  Button,
  Alert,
  ScrollView,
} from "react-native";

export default function HomeScreen() {
  const mostrarMensaje = () => {
    Alert.alert(
      "La Tri",
      "¡Vamos Ecuador!"
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>
        Selección Ecuatoriana de Fútbol
      </Text>

      <Image
        source={require("../../assets/escudo.png")}
        style={styles.image}
      />

      <View style={styles.card}>
        <Text style={styles.info}>
          Confederación: CONMEBOL
        </Text>

        <Text style={styles.info}>
          Entrenador: Sebastián Beccacece
        </Text>

        <Text style={styles.info}>
          Estadio: Rodrigo Paz Delgado
        </Text>
      </View>

      <Button
        title="¡Vamos La Tri!"
        onPress={mostrarMensaje}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    padding: 20,
  },

  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#003DA5",
    marginBottom: 20,
    textAlign: "center",
  },

  image: {
    width: 180,
    height: 180,
    resizeMode: "contain",
    marginBottom: 20,
  },

  card: {
    width: "100%",
    backgroundColor: "#FFCC00",
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
  },

  info: {
    fontSize: 18,
    marginBottom: 10,
  },
});