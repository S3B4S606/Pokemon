interface SearchProps {
    value: string;
    onChange: (value: string) => void;
}

function Search({ value, onChange }: SearchProps) {
    return (
        <div className="mb-4">
            <input
                type="text"
                className="form-control"
                placeholder="Buscar Pokémon..."
                value={value}
                onChange={(e) => onChange(e.target.value)}
            />
        </div>
    );
}

export default Search;