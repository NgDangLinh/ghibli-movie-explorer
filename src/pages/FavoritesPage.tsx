import type { Dispatch, SetStateAction } from "react";

import MovieGrid from "../components/MovieGrid";
import useFilms from "../hooks/useFilms";

interface FavoritesPageProps {
    favorites: string[];
    setFavorites: Dispatch<SetStateAction<string[]>>;
}

function FavoritesPage({
    favorites,
    setFavorites
}: FavoritesPageProps) {
    const { films, loading, error } = useFilms();

const favoritesFilms = films.filter((film) => {
    return favorites.includes(film.id);
})

if (loading) {
    return <div>Loading...</div>;
}

if (error) {
    return <div>{error}</div>;
}

if (favoritesFilms.length===0) {
    return <div>No favorite movies yet.</div>
}
    return (
        <div>
            
            <h1>My Favorites</h1>
            <MovieGrid 
            films={favoritesFilms}
            favorites={favorites}
            setFavorites={setFavorites}
            />
        </div>
    );
}

export default FavoritesPage;