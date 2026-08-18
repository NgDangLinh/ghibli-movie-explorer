import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import MovieDetailPage from "./pages/MovieDetailPage";
import FavoritesPage from "./pages/FavoritesPage";
import Header from "./components/Header";
import useFavorites from "./hooks/useFavorites";
import "./App.css";



function App() {
  const { favorites, setFavorites } = useFavorites();
  return (
    <>
        <Header />

        <Routes>
            <Route path="/" element={<HomePage favorites={favorites} setFavorites={setFavorites} />} />
            <Route path="/movies/:filmId" element={<MovieDetailPage />} />
            <Route path="/favorites" element={<FavoritesPage favorites={favorites} setFavorites={setFavorites} />} />
        </Routes>
    </>
);
}

export default App;