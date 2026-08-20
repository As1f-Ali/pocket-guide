import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { Link } from "expo-router";
import places from "../../src/data/places.json";
import { useFavourites } from "../../src/context/FavouritesContext";

export default function Browse() {
  const { toggleFavourite, isFavourite } = useFavourites();

  return (
    <FlatList
      data={places}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => {
        const favourite = isFavourite(item.id);

        return (
          <View style={styles.card}>
            <Link
              href={{
                pathname: "/place/[id]",
                params: { id: item.id },
              }}
              asChild
            >
              <Pressable style={styles.placeInfo}>
                <Text style={styles.name}>{item.name}</Text>
                <Text>{item.category}</Text>
                <Text>{item.state}</Text>
              </Pressable>
            </Link>

            <Pressable
              style={styles.favouriteButton}
              onPress={() => toggleFavourite(item.id)}
            >
              <Text style={styles.favouriteText}>
                {favourite ? "♥" : "♡"}
              </Text>
            </Pressable>
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 10,
    padding: 16,
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  placeInfo: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
  favouriteButton: {
    padding: 10,
  },
  favouriteText: {
    fontSize: 28,
  },
});