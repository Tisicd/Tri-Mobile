import {
  Alert,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function SpainScreen() {
  const mostrarMensaje = () => {
    Alert.alert(
      "¡Campeones del Mundo 2026!",
      "¡Viva España!"
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>
        Selección Española de Fútbol
      </Text>
      <View style={styles.card}>
        <Text style={styles.info}>
          Campeón del Mundo 2026
        </Text>
      </View>

      <Image
        source={require("../../../assets/logo1.png")}
        style={styles.image}
      />

      <View style={styles.card}>
        <Text style={styles.info}>
          Confederación: UEFA
        </Text>

        <Text style={styles.info}>
          Entrenador: Luis de la Fuente
        </Text>

        <Text style={styles.info}>
          Estadio: Santiago Bernabéu
        </Text>

        <Text style={styles.info}>
          Capitán: Álvaro Morata
        </Text>

        <Text style={styles.info}>
          Final: 2-1
        </Text>
      </View>

      <Button
        title="¡Campeones del Mundo!"
        onPress={mostrarMensaje}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#b60000",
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
    backgroundColor: "#c0c304",
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
  },

  info: {
    fontSize: 18,
    marginBottom: 10,
  },
});
