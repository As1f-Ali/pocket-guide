import { FlatList, StyleSheet, Text, View, Pressable } from "react-native";
import { Link } from "expo-router";
import places from "../../src/data/places.json";

export default function Browse() {
  return (
    <FlatList
      data={places}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <Link
            href={{
            pathname: "/place/[id]",
            params: { id: item.id },
            }}
            asChild
        >
            <Pressable style={styles.card}>
            <Text style={styles.name}>{item.name}</Text>
            <Text>{item.category}</Text>
            </Pressable>
        </Link>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    margin: 10,
    borderWidth: 1,
    borderRadius: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
});