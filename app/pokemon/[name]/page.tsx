async function getPokemon(name: string) {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

  if (!res.ok) {
    return null;
  }

  return res.json();
}

export default async function PokemonPage({ params }: { params: Promise<{ name: string }> }) {
  const resolvedParams = await params;
  const name = resolvedParams.name;

  console.log("Nome recebido:", name);

  const pokemon = await getPokemon(name);

  if (!pokemon) {
    return <p>Pokémon não encontrado</p>;
  }

  return (
    <main>
      <h2>{pokemon.name}</h2>

      <img src={pokemon.sprites.front_default} alt={pokemon.name} />

      <p><strong>Altura:</strong> {pokemon.height / 10} m</p>
      <p><strong>Peso:</strong> {pokemon.weight / 10} kg</p>

      <p><strong>Tipos:</strong></p>
      <ul>
        {pokemon.types.map((t) => (
          <li key={t.type.name}>{t.type.name}</li>
        ))}
      </ul>

      <p><strong>Habilidades:</strong></p>
      <ul>
        {pokemon.abilities.slice(0, 3).map((a) => (
          <li key={a.ability.name}>{a.ability.name}</li>
        ))}
      </ul>
    </main>
  );
}