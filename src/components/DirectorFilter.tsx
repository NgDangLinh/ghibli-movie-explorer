interface DirectorFilterProps {
    directors: string[];
    selectedDirector: string;
    setSelectedDirector: (value: string) => void;
}

function DirectorFilter({
    directors,
    selectedDirector,
    setSelectedDirector
}: DirectorFilterProps) {
    return (
        <select
            value={selectedDirector}
            onChange={(event) => {
                setSelectedDirector(event.target.value);
            }}
        >
            <option value="">All directors</option>

            {directors.map((director) => (
                <option key={director} value={director}>
                    {director}
                </option>
            ))}
        </select>
    );
}

export default DirectorFilter;