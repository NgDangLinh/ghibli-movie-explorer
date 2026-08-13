import type { Film } from "../types/film";

const API_URL = import.meta.env.VITE_GHIBLI_API_URL;

export async function getFilms(): Promise<Film[]> {
    const response = await fetch(`${API_URL}/films`);

    const data = await response.json();

    return data;
}

export async function getFilmById(filmId: string): Promise<Film> {
    const response = await fetch(`${API_URL}/films/${filmId}`);

    const data = await response.json();

    return data;
}