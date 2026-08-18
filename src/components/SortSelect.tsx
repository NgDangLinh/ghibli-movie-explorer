interface SortSelectProps {
    sortOption: string;
    setSortOption: (value: string) => void;
}

function SortSelect({
    sortOption,
    setSortOption
}: SortSelectProps) {
    return (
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
    )
}

export default SortSelect;