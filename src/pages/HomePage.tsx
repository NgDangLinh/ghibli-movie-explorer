import { useMemo, useState } from "react";
import MovieGrid from "../components/MovieGrid";
import type { Dispatch, SetStateAction } from "react";
import useFilms from "../hooks/useFilms";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import EmptyState from "../components/EmptyState";
import { filterFilms } from "../utils/filterFilms";
import { sortFilms } from "../utils/sortFilms";
import SearchControls from "../components/SearchControls";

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

const filteredFilms = filterFilms(
    films,
    searchTerm,
    selectedDirector
);

const sortedFilms = useMemo(() => {
    return sortFilms(filteredFilms, sortOption);
}, [filteredFilms, sortOption]);

if (loading) {
    return <Loading/>
}
if (error) {
    return <ErrorMessage error={error} />;
}
if (films.length === 0) {
    return <EmptyState />;
}

return (
    <div>
        <SearchControls
    searchTerm={searchTerm}
    setSearchTerm={setSearchTerm}
    directors={directors}
    selectedDirector={selectedDirector}
    setSelectedDirector={setSelectedDirector}
    sortOption={sortOption}
    setSortOption={setSortOption}
/>
        <MovieGrid films={sortedFilms} 
                favorites={favorites}
                setFavorites={setFavorites}  />
    </div>  
);

}

export default HomePage;
