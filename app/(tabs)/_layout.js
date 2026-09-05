import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useTheme } from "../../src/context/ThemeContext";

export default function TabsLayout() {
  const { darkMode } = useTheme();
  return (
    <Tabs
      screenOptions={{
        tabBarStyle: {
          backgroundColor: darkMode ? "#1e1e1e" : "#ffffff",
          borderTopColor: darkMode ? "#555555" : "#cccccc",
        },
        tabBarActiveTintColor: darkMode ? "#ffffff" : "#000000",
        tabBarInactiveTintColor: darkMode ? "#aaaaaa" : "#666666",
        headerStyle: {
          backgroundColor: darkMode ? "#1e1e1e" : "#ffffff",
        },
        headerTintColor: darkMode ? "#ffffff" : "#000000",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Browse",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="compass-outline" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="favourites"
        options={{
          title: "Favourites",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="heart-outline" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}