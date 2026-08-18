import type { Dispatch, SetStateAction } from "react";
import type { Film } from "../types/film";
import MovieCard from "./MovieCard";

interface MovieGridProps {
    films:Film[];
    favorites: string[];
    setFavorites: Dispatch<SetStateAction<string[]>>;
}

function MovieGrid({ films, favorites, setFavorites }: MovieGridProps){
    return(
        <div className="movie-grid">
            {films.map((film) => (
                <MovieCard film={film} key={film.id} favorites={favorites} setFavorites={setFavorites}/>
            ))}
        </div>
    );
}

export default MovieGrid;