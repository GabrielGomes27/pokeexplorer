import Link from "next/link";

export default function PokemonCard({ name }) {
  const imageUrl = `https://img.pokemondb.net/artwork/${name}.jpg`;

  return (
    <Link href={`/pokemon/${name}`}>
        <div style={{
            border: "1px solid #ddd",
            padding: "10px",
            margin: "10px",
            textAlign: "center"
        }}>
            <h3>{name}</h3>
            <img src={imageUrl} alt={name} width="120" />
        </div>
    </Link>
  );
}