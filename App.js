import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, TextInput, Image } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>

      
      <Image
        source={{
          uri: "https://img.freepik.com/vetores-gratis/mulher-de-negocio-ou-um-funcionario-que-trabalha-na-mesa-de-escritorio_3446-679.jpg?semt=ais_hybrid&w=740&q=80",
        }}
        style={styles.topImage}
      />

      <Text style={styles.title}>Cadastre-se</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome completo"
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        secureTextEntry
      />

      <View style={styles.button}>
        <Text style={styles.buttonText}>Criar conta</Text>
      </View>

      <Text style={styles.or}>--------------------------ou------------------------</Text>

      <View style={styles.socialContainer}>
        
        <View style={styles.socialButton}>
          <Image
            source={{
              uri: "https://storage.googleapis.com/support-kms-prod/ZAl1gIwyUsvfwxoW9ns47iJFioHXODBbIkrK",
            }}
            style={styles.socialIcon}
          />
        </View>
        
        <View style={styles.socialButton}>
          <Image
            source={{
              uri: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Facebook_f_logo_%282019%29.svg/1280px-Facebook_f_logo_%282019%29.svg.png",
            }}
            style={styles.socialIcon}
          />
        </View>
        
        <View style={styles.socialButton}>
          <Image
            source={{
              uri: "https://img.favpng.com/19/25/9/scalable-vector-graphics-github-computer-icons-logo-computer-file-png-favpng-GRYRADbE9437SkThu9hB2QtbQ.jpg",
            }}
            style={styles.socialIcon}
          />
        </View>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
    justifyContent: "center",
  },

  topImage: {
    width: "100%",
    height: 200,
    resizeMode: "contain",
    marginBottom: 10,
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },

  input: {
    height: 40,
    borderColor: "#ccc",
    borderWidth: 1,
    marginBottom: 20,
    paddingHorizontal: 10,
    borderRadius: 5,
  },

  button: {
    backgroundColor: "#00A6C0",
    height: 45,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 5,
    marginBottom: 30,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  or: {
    textAlign: "center",
    color: "#999",
    marginVertical: 15,
    marginBottom: 30,
  },

  socialContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 30,
  },

  socialButton: {
    backgroundColor: "#F3F7FD",
    padding: 14,
    borderRadius: 12,
    marginHorizontal: 8,
  },

  socialIcon: {
    width: 30,
    height: 30,
    resizeMode: "contain",
  },
});
