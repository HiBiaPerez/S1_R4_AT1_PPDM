// Conectamos o mobile ao back-end pelo AXIOS
import { useEffect, useState } from "react";

import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ImageBackground,
  Image,
} from "react-native";

import axios from "axios";

export default function App() {
  const [lanches, setLanches] = useState([]);

  async function fetchLanches() {
    try {
      const response = await axios.get(
        "https://www.themealdb.com/api/json/v1/1/search.php?s=burger",
      );
      setLanches(response.data.meals);
      console.log(response.data.meals);
    } catch (error) {
      console.log("Erro ao buscar lanche!");
    }
  }

  // Serve para executar alguma ação quando algo acontece no componente
  // Execute a cada renderização do componente
  // useEffect(() => {
  //   console.log("Renderização ocorreu!")
  // })

  // Executa apenas uma vez ao montar o componente
  useEffect(() => {
    fetchLanches();
  }, []);

  function pegarIngredientes(meal) {
    const ingredientes = [];

    for (let i = 1; i <= 20; i++) {
      const ingrediente = meal[`strIngredient${i}`];
      const medida = meal[`strMeasure${i}`];

      if (ingrediente && ingrediente.trim() !== "") {
        ingredientes.push({
          nome: ingrediente,
          quantidade: medida ? medida.trim() : "",
        });
      }
    }

    return ingredientes;
  }

  return (
    <ImageBackground
      source={require("./assets/Lanches.jpg")}
      style={styles.background}
    >
      <Text style={styles.text}>Receitas de lanches</Text>
      <FlatList
        data={lanches}
        keyExtractor={(item) => String(item.idMeal)}
        renderItem={({ item }) => {
          const ingredientes = pegarIngredientes(item);

          return (
            <View style={styles.card}>
              <View style={styles.escrita}>
                <Text style={styles.strMeal}>{item.strMeal}</Text>
                <Text>Ingredientes:</Text>

                {ingredientes.map((ingrediente, index) => (
                  <Text key={index}>
                    {ingrediente.nome} - {ingrediente.quantidade}
                  </Text>
                ))}
              </View>

              <Image style={styles.image} source={{ uri: item.strMealThumb }} />
            </View>
          );
        }}
      />
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
  },

  text: {
    margin: 10,
    fontSize: 25,
    color: "#fff",
    backgroundColor: "#724a3dff",
    padding: 10,
    borderRadius: 70, // Arredonda a borda
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#E4BB9D",
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    gap: 10,
    flexDirection: "row",
    width: 360,
    alignItems: "center",
    justifyContent: "center"
  },

  strMeal: {
    fontSize: 20,
    color: "#000",
    fontWeight: "bold",
  },

  image: {
    // Colocar uma altura e uma largura:
    height: 150,
    width: 150,
    borderRadius: 10,
  },

  escrita: {
    flex: 1,
  },
});
