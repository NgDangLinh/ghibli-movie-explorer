interface SearchInputProps {
    searchTerm: string;
    setSearchTerm: (value: string) => void;
}

function SearchInput({
    searchTerm,
    setSearchTerm
}: SearchInputProps){
    return (
    <input
        value={searchTerm}
        onChange={(event) => {
            setSearchTerm(event.target.value);
        }}
    />
);
}

export default SearchInput