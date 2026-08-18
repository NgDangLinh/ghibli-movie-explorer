import { useEffect, useState } from "react";

function useFavorites() {
    const [favorites, setFavorites] = useState<string[]>(() => {
    const savedFavorites = localStorage.getItem("favorites");

    if (!savedFavorites) {
        return [];
    }

    return JSON.parse(savedFavorites);
});
    useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);
  return {
    favorites,
    setFavorites
  };
}

export default useFavorites;