import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function PokemonDetail() {
    const { id } = useParams();
    const [pokemon, setPokemon] = useState<any>(null);

    useEffect(() => {
        fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
            .then((res) => res.json())
            .then((data) => setPokemon(data));
    }, [id]);

    if (!pokemon) {
        return <h2>Cargando...</h2>;
    }

    return (
        <div className="container mt-4">

            <h1>{pokemon.name}</h1>

            <img src={pokemon.sprites.front_default} alt={pokemon.name} />

            <p><strong>ID:</strong> {pokemon.id}</p>
            <p><strong>Altura:</strong> {pokemon.height}</p>
            <p><strong>Peso:</strong> {pokemon.weight}</p>

            <h3>Tipos</h3>
            <ul>
                {pokemon.types.map((t: any) => (
                    <li key={t.type.name}>{t.type.name}</li>
                ))}
            </ul>

            <h3>Habilidades</h3>
            <ul>
                {pokemon.abilities.map((h: any) => (
                    <li key={h.ability.name}>{h.ability.name}</li>
                ))}
            </ul>

        </div>
    );
}

export default PokemonDetail;