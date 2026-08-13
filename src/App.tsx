import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import MovieDetailPage from "./pages/MovieDetailPage";
import { useEffect, useState } from "react";
import FavoritesPage from "./pages/FavoritesPage";



function App() {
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
  return (
    <Routes>
      <Route path="/" 
      element={
      <HomePage
          favorites={favorites} 
          setFavorites={setFavorites} 
          />} />
      <Route path="/movies/:filmId" element={<MovieDetailPage />} />

      <Route
        path="/favorites"
        element={
            <FavoritesPage
                favorites={favorites}
                setFavorites={setFavorites}
            />
        }
    />
    </Routes>

  );
}

export default App;