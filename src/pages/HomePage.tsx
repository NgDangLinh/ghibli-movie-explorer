import { useMemo, useState } from "react";
import MovieGrid from "../components/MovieGrid";
import type { Dispatch, SetStateAction } from "react";
import useFilms from "../hooks/useFilms";

interface HomePageProps {
    favorites: string[];
    setFavorites: Dispatch<SetStateAction<string[]>>;
}
function HomePage({ favorites, setFavorites }: HomePageProps){

const [searchTerm, setSearchTerm] = useState("");
const [selectedDirector, setSelectedDirector] = useState("");
const [sortOption, setSortOption] = useState("");

const { films, loading, error } = useFilms();


const directors = useMemo(() => {
    return Array.from(
        new Set(
            films.map((film) => film.director)
        )
    );
}, [films]);

const filteredFilms = useMemo(() => {
    return films.filter((film) => {
        const matchesSearch = film.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchesDirector =
            selectedDirector === "" ||
            film.director === selectedDirector;

        return matchesSearch && matchesDirector;
    });
}, [films, searchTerm, selectedDirector]);

const sortedFilms = useMemo(() => {
    const result = [...filteredFilms];

    if (sortOption === "title-asc") {
        result.sort((filmA, filmB) => {
            return filmA.title.localeCompare(filmB.title);
        });
    }

    if (sortOption === "title-desc") {
        result.sort((filmA, filmB) => {
            return filmB.title.localeCompare(filmA.title);
        });
    }

    if (sortOption === "rating-asc") {
        result.sort((filmA, filmB) => {
            return Number(filmA.rt_score) - Number(filmB.rt_score);
        });
    }

    if (sortOption === "rating-desc") {
        result.sort((filmA, filmB) => {
            return Number(filmB.rt_score) - Number(filmA.rt_score);
        });
    }

    return result;
}, [filteredFilms, sortOption]);


if (loading) {
    return <div>Loading...</div>
}
if (error) {
    return <div>{error}</div>
}
if (films.length === 0) {
    return <div>No movies found.</div>
}

return (
    <div>
        <input 
        value={searchTerm} 
        onChange={(event) => {
            setSearchTerm(event.target.value);
        }}
        />
        <select
        value={selectedDirector}
        onChange={(event) => {
            setSelectedDirector(event.target.value);
        }}>
            <option value={""}>All directors</option>
            {
                directors.map((director) => (
                    <option key ={director} value={director}>{director}</option>
                ))
            }
        </select>
            
        <select
            value={sortOption}
            onChange={(event) => {
                setSortOption(event.target.value);
            }}>
                <option value="">Default</option>
                <option value="title-asc">Title (A-Z)</option>
                <option value="title-desc">Title (Z-A)</option>
                <option value="rating-asc">Rating (Low to High)</option>
                <option value="rating-desc">Rating (High to Low)</option>
        </select>
        <MovieGrid films={sortedFilms} 
                favorites={favorites}
                setFavorites={setFavorites}  />
    </div>  
);

}

export default HomePage;
