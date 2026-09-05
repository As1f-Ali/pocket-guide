import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import places from "../../src/data/places.json";
import { useFavourites } from "../../src/context/FavouritesContext";
import { useTheme } from "../../src/context/ThemeContext";

export default function Favourites() {
  const { favourites, clearFavourites } = useFavourites();
  const { darkMode } = useTheme();

  const theme = darkMode
  ? {
      background: "#121212",
      text: "#ffffff",
      card: "#1e1e1e",
      border: "#555555",
    }
  : {
      background: "#ffffff",
      text: "#000000",
      card: "#ffffff",
      border: "#cccccc",
    };

  const favouritePlaces = places.filter((place) =>
    favourites.includes(place.id)
  );

  if (favouritePlaces.length === 0) {
    return (
      <View style={[styles.emptyContainer,
        { backgroundColor: theme.background },
      ]}>
        <Text style={[styles.emptyText,
          {
            color: theme.text
          }
        ]}>No favourites yet.</Text>
      </View>
    );
  }

  return (
    <View style={[styles.container,
      {
        backgroundColor: theme.background
      },
    ]}>
      <Pressable style={[styles.clearButton, {backgroundColor: theme.card, borderColor: theme.border}]} onPress={clearFavourites}>
        <Text style={[styles.clearButtonText, { color: theme.text }]}>Clear all favourites</Text>
      </Pressable>

      <FlatList
        data={favouritePlaces}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.name, {color: theme.text}]}>{item.name}</Text>
            <Text style={{color: theme.text}}>{item.category}</Text>
            <Text style={{color: theme.text}}>{item.state}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  clearButton: {
    margin: 10,
    padding: 14,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: "center",
  },
  clearButtonText: {
    fontSize: 16,
    fontWeight: "bold",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    fontSize: 18,
  },
  card: {
    margin: 10,
    padding: 16,
    borderWidth: 1,
    borderRadius: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
});