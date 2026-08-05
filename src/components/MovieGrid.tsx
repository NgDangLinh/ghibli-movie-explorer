import { Film } from "../types/film";
import MovieCard from "./MovieCard";

interface MovieGridProps {
    films:Film[];
}

function MovieGrid({ films }: MovieGridProps){
    return(
        <div>
            {films.map((film) => (
                <MovieCard film={film} key={film.id}/>
            ))}
        </div>
    );
}

export default MovieGrid;