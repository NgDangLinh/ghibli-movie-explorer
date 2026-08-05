import { Film } from "../types/film";

const API_URL = import.meta.env.VITE_GHIBLI_API_URL;
export async function getFilms(): Promise<Film[]> {
    const response = await fetch(`${API_URL}/films`);

    const data = await response.json();

    return data;
}