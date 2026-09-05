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
import { useTheme } from "../../src/context/ThemeContext";

export default function PlaceDetails() {
  const { id } = useLocalSearchParams();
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

  const { toggleFavourite, isFavourite } = useFavourites();

  const place = places.find((item) => item.id === id);

  if (!place) {
    return <Text style={{ color: theme.text }}>Place not found</Text>;
  }

  const favourite = isFavourite(place.id);

  return (
    <>
      <Stack.Screen
        options={{
          title: place.name,
          headerStyle: {
            backgroundColor: theme.card,
          },
          headerTintColor: theme.text,
        }}
      />

      <ScrollView contentContainerStyle={[styles.container, { backgroundColor: theme.background }]}>
        <Image source={{ uri: place.image }} style={styles.image} />

        <Text style={[styles.name, { color: theme.text }]}>{place.name}</Text>

        <Text style={[styles.label, { color: theme.text }]}>State</Text>
        <Text style={[styles.text, { color: theme.text }]}>{place.state}</Text>

        <Text style={[styles.label, { color: theme.text }]}>Category</Text>
        <Text style={[styles.text, { color: theme.text }]}>{place.category}</Text>

        <Text style={[styles.label, { color: theme.text }]}>Rating</Text>
        <Text style={[styles.text, { color: theme.text }]}>{place.rating}</Text>

        <Text style={[styles.label, { color: theme.text }]}>Best Time to Visit</Text>
        <Text style={[styles.text, { color: theme.text }]}>{place.bestTime}</Text>

        <Text style={[styles.label, { color: theme.text }]}>Tagline</Text>
        <Text style={[styles.text, { color: theme.text }]}>{place.tagline}</Text>

        <Text style={[styles.label, { color: theme.text }]}>About</Text>
        <Text style={[styles.text, { color: theme.text }]}>{place.about}</Text>

        <Text style={[styles.label, { color: theme.text }]}>Highlights</Text>

        {place.highlights.map((highlight, index) => (
          <Text key={index} style={[styles.text, { color: theme.text }]}>
            • {highlight}
          </Text>
        ))}

        <Pressable
          style={[styles.favouriteButton,
            {
              backgroundColor: theme.card,
              borderColor: theme.border,
            }
          ]}
          onPress={() => toggleFavourite(place.id)}
        >
          <Text style={[styles.favouriteButtonText, { color: theme.text }]}>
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