import {
  Alert,
  Button,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function ArgentinaScreen() {
  const mostrarMensaje = () => {
    Alert.alert(
      "¡Cebollitas subcampeon!",
      "¡Bien jugado Argentina!"
    );
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>
        Selección Argentina de Fútbol
      </Text>
      <View style={styles.card}>
        <Text style={styles.info}>
          Bienvenido, Christian Tisalema
        </Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.info}>
          Segundo Lugar
        </Text>
      </View>

      <Image
        source={require("../../../assets/escudo.png")}
        style={styles.image}
      />

      <View style={styles.card}>
        <Text style={styles.info}>
          Confederación: CONMEBOL
        </Text>

        <Text style={styles.info}>
          Entrenador: Lionel Scaloni
        </Text>

        <Text style={styles.info}>
          Estadio: Estadio Monumental Antonio Vespucio Liberti
        </Text>

        <Text style={styles.info}>
          Capitan: Leonel Messi
        </Text>

        <Text style={styles.info}>
          Final: 2-1
        </Text>
      </View>

      <Button
        title="¡Cebollitas subcampeon!"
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
    backgroundColor: "#149ee3",
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
  },

  info: {
    fontSize: 18,
    marginBottom: 10,
  },
});
