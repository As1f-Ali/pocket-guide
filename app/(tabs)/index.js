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
import { useTheme } from "../../src/context/ThemeContext";

export default function Browse() {
  const { toggleFavourite, isFavourite } = useFavourites();
  const { darkMode, toggleTheme } = useTheme();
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

  return (
    <>
      <Pressable
      onPress={toggleTheme}
      style={{
        padding:12,
        alignItems: "center",
        backgroundColor: theme.card,
        borderBottomWidth: 1,
        borderBottomColor: theme.border,
      }}
      >
        <Text style={{ color: theme.text}}>
          {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          </Text>
      </Pressable>
      
      <FlatList
        style={{ backgroundColor: theme.background }}
        data={places}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const favourite = isFavourite(item.id);

          return (
            <View style={[
              styles.card,
              {
                backgroundColor: theme.card,
                borderColor: theme.border
              }
              ]}>
              <Link
                href={{
                  pathname: "/place/[id]",
                  params: { id: item.id },
                }}
                asChild
              >
                <Pressable style={styles.placeInfo}>
                  <Text style={[styles.name, { color: theme.text }]}>{item.name}</Text>
                  <Text style={{ color: theme.text }}>{item.category}</Text>
                  <Text style={{ color: theme.text }}>{item.state}</Text>
                </Pressable>
              </Link>

              <Pressable
                style={styles.favouriteButton}
                onPress={() => toggleFavourite(item.id)}
              >
                <Text style={[styles.favouriteText, { color: theme.text }]}>
                  {favourite ? "♥" : "♡"}
                </Text>
              </Pressable>
            </View>
          );
        }}
      />
    </>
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