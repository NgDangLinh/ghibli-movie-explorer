import type { Film } from "../types/film";

export function sortFilms(
    films: Film[],
    sortOption: string
): Film[] {
    const sortedFilms = [...films];

    if (sortOption === "title-asc") {
        sortedFilms.sort((filmA, filmB) => {
            return filmA.title.localeCompare(filmB.title);
        });
    }

    if (sortOption === "title-desc") {
        sortedFilms.sort((filmA, filmB) => {
            return filmB.title.localeCompare(filmA.title);
        });
    }

    if (sortOption === "rating-asc") {
        sortedFilms.sort((filmA, filmB) => {
            return Number(filmA.rt_score) - Number(filmB.rt_score);
        });
    }

    if (sortOption === "rating-desc") {
        sortedFilms.sort((filmA, filmB) => {
            return Number(filmB.rt_score) - Number(filmA.rt_score);
        });
    }

    return sortedFilms;
}