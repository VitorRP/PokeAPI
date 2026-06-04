import { Pokemon } from '../models/Pokemon';

interface PokeApiResponse {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: {
    type: {
      name: string;
    };
  }[];
}

async function fetchPokemon(
  nameOrId: string | number,
): Promise<Pokemon | null> {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nameOrId}`);

  if (!response.ok) {
    return null;
  }

  const data: PokeApiResponse = await response.json();

  return {
    id: data.id,
    name: data.name,
    height: data.height,
    weight: data.weight,
    types: data.types.map((t) => t.type.name),
  };
}
