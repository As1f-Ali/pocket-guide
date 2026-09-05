import { Stack } from "expo-router";
import { FavouritesProvider } from "../src/context/FavouritesContext";
import { ThemeProvider } from "../src/context/ThemeContext";

export default function RootLayout() {
  return (
    <ThemeProvider>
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
    </ThemeProvider>
  );
}