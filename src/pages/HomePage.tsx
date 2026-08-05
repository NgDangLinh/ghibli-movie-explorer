import { useEffect, useState } from "react";
import { Film } from "../types/film";
import { getFilms } from "../services/ghibliApi";
import MovieGrid from "../components/MovieGrid";

function HomePage(){
    //films giữ dữ liệu và setFilms là để cập nhật dữ liệu
const [films, setFilms] = useState<Film[]>([]);
const [searchTerm, setSearchTerm] = useState("");
const [selectedDirector, setSelectedDirector] = useState("");
const [sortOption, setSortOption] = useState("title");


const directors = Array.from(
    new Set(
        films.map((film) => film.director)
    )
);

const filteredFilms = films.filter((film) => {
    const matchesSearch = film.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDirector = (selectedDirector === "") || (film.director === selectedDirector);
    return matchesSearch && matchesDirector;
});

const sortedFilms = filteredFilms.sort((filmA, filmB) => {

});

useEffect(() => {
    const fetchFilms = async () => {
        const data = await getFilms();
        setFilms(data);
        console.log(data);
    };

    fetchFilms();
}, []);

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
                <option value="title">Default</option>
                <option value="title-asc">Title (A-Z)</option>
                <option value="title-desc">Title (Z-A)</option>
                <option value="rating-asc">Rating (Low to High)</option>
                <option value="rating-desc">Rating (High to Low)</option>
        </select>
        <MovieGrid films={filteredFilms} />
    </div>  
);

}

export default HomePage;
