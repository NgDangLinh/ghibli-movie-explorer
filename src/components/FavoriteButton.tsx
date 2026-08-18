import type { Dispatch, SetStateAction } from "react";

interface FavoriteButtonProps {
    filmId: string;
    favorites: string[];
    setFavorites: Dispatch<SetStateAction<string[]>>;
}

function FavoriteButton({
    filmId,
    favorites,
    setFavorites
}: FavoriteButtonProps) {
    const isFavorite = favorites.includes(filmId);
    return (
        <button
            onClick={(event) => {
                event.stopPropagation();
                if (isFavorite){
                    setFavorites(favorites.filter((id) => {
                        return id !== filmId;
                    })
                );
                } else {
                    setFavorites([...favorites, filmId ])
                }
            }}
            >
                {isFavorite ? "❤️ Remove Favorite" : "🤍 Favorite"}
            </button>
    )
}
export default FavoriteButton;