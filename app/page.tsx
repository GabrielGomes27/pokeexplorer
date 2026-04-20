import PokemonCard from "@/components/PokemonCard";

async function getPokemons() {
   const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
  return res.json();
}

export default async function Home() {
  const data = await getPokemons();

  return (
    <main>
      <h2>Lista de Pokémon</h2>

      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {data.results.map((pokemon) => (
          <PokemonCard key={pokemon.name} name={pokemon.name} />
        ))}
      </div>
    </main>
  );
}