import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";
import { Stack, useLocalSearchParams } from "expo-router";
import places from "../../src/data/places.json";
import { useFavourites } from "../../src/context/FavouritesContext";

export default function PlaceDetails() {
  const { id } = useLocalSearchParams();

  const { toggleFavourite, isFavourite } = useFavourites();

  const place = places.find((item) => item.id === id);

  if (!place) {
    return <Text>Place not found</Text>;
  }

  const favourite = isFavourite(place.id);

  return (
    <>
      <Stack.Screen
        options={{
          title: place.name,
        }}
      />

      <ScrollView contentContainerStyle={styles.container}>
        <Image source={{ uri: place.image }} style={styles.image} />

        <Text style={styles.name}>{place.name}</Text>

        <Text style={styles.label}>State</Text>
        <Text style={styles.text}>{place.state}</Text>

        <Text style={styles.label}>Category</Text>
        <Text style={styles.text}>{place.category}</Text>

        <Text style={styles.label}>Rating</Text>
        <Text style={styles.text}>{place.rating}</Text>

        <Text style={styles.label}>Best Time to Visit</Text>
        <Text style={styles.text}>{place.bestTime}</Text>

        <Text style={styles.label}>Tagline</Text>
        <Text style={styles.text}>{place.tagline}</Text>

        <Text style={styles.label}>About</Text>
        <Text style={styles.text}>{place.about}</Text>

        <Text style={styles.label}>Highlights</Text>

        {place.highlights.map((highlight, index) => (
          <Text key={index} style={styles.text}>
            • {highlight}
          </Text>
        ))}

        <Pressable
          style={styles.favouriteButton}
          onPress={() => toggleFavourite(place.id)}
        >
          <Text style={styles.favouriteButtonText}>
            {favourite ? "Remove from Favourites" : "Add to Favourites"}
          </Text>
        </Pressable>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  image: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 20,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  label: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 5,
  },
  text: {
    fontSize: 16,
    lineHeight: 24,
  },
  favouriteButton: {
    marginTop: 30,
    marginBottom: 20,
    padding: 15,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: "center",
  },
  favouriteButtonText: {
    fontSize: 16,
    fontWeight: "bold",
  },
});