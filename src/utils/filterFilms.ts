import type { Film } from "../types/film";

export function filterFilms(
    films: Film[],
    searchTerm: string,
    selectedDirector: string
): Film[] {
    return films.filter((film) => {
    const matchesSearch =
        film.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

    const matchesDirector =
        selectedDirector === "" ||
        film.director === selectedDirector;

    return matchesSearch && matchesDirector;
});
}