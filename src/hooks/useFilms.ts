import { useEffect, useState } from "react";
import type { Film } from "../types/film";
import { getFilms } from "../services/ghibliApi";

function useFilms() {

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [films, setFilms] = useState<Film[]>([]);

useEffect(() => {
    const fetchFilms = async () => {
        try {
          const data = await getFilms();
        setFilms(data);
        setLoading(false);
        console.log(data);  
        } catch {
            setError("Failed to load films");
            setLoading(false);
        }
        
    };

    fetchFilms();
}, []);

return {
    films,
    loading,
    error
}
}

export default useFilms;
