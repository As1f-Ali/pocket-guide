import { Stack } from "expo-router";
import { FavouritesProvider } from "../src/context/FavouritesContext";

export default function RootLayout() {
  return (
    <FavouritesProvider>
      <Stack>
        <Stack.Screen
          name="(tabs)"
          options={{
            headerShown: false,
          }}
        />
      </Stack>
    </FavouritesProvider>
  );
}