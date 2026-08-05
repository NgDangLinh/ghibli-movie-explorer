import { Film } from "../types/film";

interface MovieCardProps {
    film:Film;
}

function MovieCard({ film }: MovieCardProps) {
    return (
        <div>
            <h2>{film.title}</h2>
            <h2> Director: {film.director}</h2>
            <h2>Score: {film.rt_score}</h2>
        </div>
    );
}

export default MovieCard;