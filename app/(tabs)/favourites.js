import { FlatList, StyleSheet, Text, View } from "react-native";
import places from "../../src/data/places.json";
import { useFavourites } from "../../src/context/FavouritesContext";

export default function Favourites() {
  const { favourites } = useFavourites();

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
  );
}

const styles = StyleSheet.create({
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