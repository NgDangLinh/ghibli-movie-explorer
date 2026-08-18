import type { Film } from "../types/film";
import { useNavigate } from "react-router-dom";
import type { Dispatch, SetStateAction } from "react";
import FavoriteButton from "./FavoriteButton";

interface MovieCardProps {
    film:Film;
    favorites: string[];
    setFavorites: Dispatch<SetStateAction<string[]>>;
}

function MovieCard({
    film,
    favorites,
    setFavorites
}: MovieCardProps) {
    const navigate = useNavigate();

    return (
        <article
            className="movie-card"
            onClick={() => {
                navigate(`/movies/${film.id}`);
            }}
        >
            <img
                className="movie-card-image"
                src={film.image}
                alt={film.title}
            />

            <div className="movie-card-content">
                <h2>{film.title}</h2>

                <p className="movie-director">
                    {film.director}
                </p>

                <div className="movie-rating">
                    <span>⭐</span>
                    <strong>{film.rt_score}</strong>
                    <span>/ 100</span>
                </div>

                <FavoriteButton
                    filmId={film.id}
                    favorites={favorites}
                    setFavorites={setFavorites}
                />
            </div>
        </article>
    );
}

export default MovieCard;