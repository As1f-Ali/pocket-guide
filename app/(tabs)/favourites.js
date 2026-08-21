import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import places from "../../src/data/places.json";
import { useFavourites } from "../../src/context/FavouritesContext";

export default function Favourites() {
  const { favourites, clearFavourites } = useFavourites();

  const favouritePlaces = places.filter((place) =>
    favourites.includes(place.id)
  );

  if (favouritePlaces.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No favourites yet.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Pressable style={styles.clearButton} onPress={clearFavourites}>
        <Text style={styles.clearButtonText}>Clear all favourites</Text>
      </Pressable>

      <FlatList
        data={favouritePlaces}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>{item.category}</Text>
            <Text>{item.state}</Text>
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