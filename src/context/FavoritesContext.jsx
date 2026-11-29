import { createContext, useContext, useState } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    const savedFavorites = localStorage.getItem("favorites");
    return savedFavorites ? JSON.parse(savedFavorites) : [];
  });

  function toggleFavorite(product) {
    setFavorites((currentFavorites) => {
      const isFavorite = currentFavorites.some(
        (item) => item.id === product.id,
      );

      const updatedFavorites = isFavorite
        ? currentFavorites.filter((item) => item.id !== product.id)
        : [...currentFavorites, product];

      localStorage.setItem("favorites", JSON.stringify(updatedFavorites));

      return updatedFavorites;
    });
  }

  function isFavorite(productId) {
    return favorites.some((item) => item.id === productId);
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, toggleFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
