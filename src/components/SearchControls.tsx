import SearchInput from "./SearchInput";
import DirectorFilter from "./DirectorFilter";
import SortSelect from "./SortSelect";

interface SearchControlsProps {
    searchTerm: string;
    setSearchTerm: (value: string) => void;

    directors: string[];
    selectedDirector: string;
    setSelectedDirector: (value: string) => void;

    sortOption: string;
    setSortOption: (value: string) => void;
}

function SearchControls({
    searchTerm,
    setSearchTerm,
    directors,
    selectedDirector,
    setSelectedDirector,
    sortOption,
    setSortOption
}: SearchControlsProps) {
    return (
        <div className="search-controls">
            <SearchInput
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
            />

            <DirectorFilter
                directors={directors}
                selectedDirector={selectedDirector}
                setSelectedDirector={setSelectedDirector}
            />

            <SortSelect
                sortOption={sortOption}
                setSortOption={setSortOption}
            />
        </div>
    );
}

export default SearchControls;