import type { Film } from "../types/film";
import { useNavigate } from "react-router-dom";
import type { Dispatch, SetStateAction } from "react";
import { getFilmById } from "../services/ghibliApi";

interface MovieCardProps {
    film:Film;
    favorites: string[];
    setFavorites: Dispatch<SetStateAction<string[]>>;
}

function MovieCard({ film, favorites, setFavorites }: MovieCardProps) {
    const navigate = useNavigate();
    const isFavorite = favorites.includes(film.id);
    return (
        <div onClick={() => {
            navigate(`/movies/${film.id}`);
        }
        }>
            
            <h2>{film.title}</h2>
            <h2> Director: {film.director}</h2>
            <h2>Score: {film.rt_score}</h2>
            <button
            onClick={(event) => {
                event.stopPropagation();
                if (isFavorite){
                    setFavorites(favorites.filter((id) => {
                        return id !== film.id;
                    })
                );
                } else {
                    setFavorites([...favorites, film.id ])
                }
            }}
            >
                {isFavorite ? "❤️ Remove Favorite" : "🤍 Favorite"}
            </button>
        </div>
    );
}

export default MovieCard;