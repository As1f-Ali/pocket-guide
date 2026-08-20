import { createContext, useContext, useState } from "react";

const FavouritesContext = createContext();

export function FavouritesProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  function toggleFavourite(id) {
    setFavourites((currentFavourites) => {
      if (currentFavourites.includes(id)) {
        return currentFavourites.filter((favouriteId) => favouriteId !== id);
      }

      return [...currentFavourites, id];
    });
  }

  function isFavourite(id) {
    return favourites.includes(id);
  }

  function clearFavourites() {
    setFavourites([]);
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