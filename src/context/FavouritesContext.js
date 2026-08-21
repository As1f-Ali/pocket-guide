import { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const FAVOURITES_KEY = "favourites";

const FavouritesContext = createContext();

export function FavouritesProvider({ children }) {
  const [favourites, setFavourites] = useState([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    async function loadFavourites() {
      try {
        const savedFavourites = await AsyncStorage.getItem(FAVOURITES_KEY);

        if (savedFavourites !== null) {
          setFavourites(JSON.parse(savedFavourites));
        }
      } catch (error) {
        console.log("Failed to load favourites:", error);
      } finally {
        setHydrated(true);
      }
    }

    loadFavourites();
  }, []);

  useEffect(() => {
    if (!hydrated) {
      return;
    }

    AsyncStorage.setItem(
      FAVOURITES_KEY,
      JSON.stringify(favourites)
    ).catch((error) => {
      console.log("Failed to save favourites:", error);
    });
  }, [favourites, hydrated]);

  function toggleFavourite(id) {
    setFavourites((currentFavourites) => {
      if (currentFavourites.includes(id)) {
        return currentFavourites.filter(
          (favouriteId) => favouriteId !== id
        );
      }

      return [...currentFavourites, id];
    });
  }

  function isFavourite(id) {
    return favourites.includes(id);
  }

  async function clearFavourites() {
    setFavourites([]);

    try {
      await AsyncStorage.removeItem(FAVOURITES_KEY);
    } catch (error) {
      console.log("Failed to clear favourites:", error);
    }
  }

  return (
    <FavouritesContext.Provider
      value={{
        favourites,
        toggleFavourite,
        isFavourite,
        clearFavourites,
      }}
    >
      {children}
    </FavouritesContext.Provider>
  );
}

export function useFavourites() {
  return useContext(FavouritesContext);
}