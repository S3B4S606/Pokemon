import { useEffect, useState } from "react";
import PokemonCard from "../components/PokemonCard";
import { getPokemons } from "../services/pokemonService";

function Home() {
    const [pokemons, setPokemons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    useEffect(() => {
        loadPokemon();
    }, []);

    const loadPokemon = async () => {
        const data = await getPokemons(150);
        setPokemons(data);
        setLoading(false);
    };

    // Filtrar Pokémon por nombre
    const filteredPokemons = pokemons.filter((pokemon) =>
        pokemon.name.toLowerCase().includes(search.toLowerCase())
    );

    if (loading) {
        return <h2>Cargando pokémons...</h2>;
    }

    return (
        <div className="container mt-4">
            <h1 className="text-center mb-4">🎮 Pokédex</h1>

            {/* Barra de búsqueda */}
            <div className="mb-4">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Buscar Pokémon..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="row">
                {filteredPokemons.length > 0 ? (
                    filteredPokemons.map((pokemon) => (
                        <div
                            className="col-md-3 col-sm-6 mb-4"
                            key={pokemon.id}
                        >
                            <PokemonCard
                                id={pokemon.id}
                                name={pokemon.name}
                                image={pokemon.image}
                                type={pokemon.type}
                            />
                        </div>
                    ))
                ) : (
                    <div className="col-12">
                        <h4 className="text-center">
                            No se encontraron Pokémon.
                        </h4>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Home;