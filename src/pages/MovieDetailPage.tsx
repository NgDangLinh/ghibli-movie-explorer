import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Film } from "../types/film";
import { getFilmById } from "../services/ghibliApi";


function MovieDetailPage() {
        const { filmId } = useParams();
        const [film, setFilm] = useState<Film>();

useEffect(() => {
    const fetchFilm = async () => {
        if (!filmId) {
            return;
        }
        const data = await getFilmById(filmId);
        setFilm(data);
    };

    fetchFilm();
}, [filmId]);

    if (!film) {
    return <div>Loading...</div>;
}


    return (
    <div>
        <h1>{film.title}</h1>
        <p>Director: {film.director}</p>
        <p>{film.description}</p>
    </div>
);
}


export default MovieDetailPage;