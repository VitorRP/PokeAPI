import { Pokemon } from '../models/Pokemon';

export function formatPokemonLine(pokemon: Pokemon): string {
  return `#${String(pokemon.id)} - ${pokemon.name} | Tipos: ${pokemon.types.join(', ')} | Altura: ${String(pokemon.height)} | Peso: ${String(pokemon.weight)} | Vida: ${String(pokemon.health)} | Ataque: ${String(pokemon.attack)}`;
}

export function formatMainMenu(): string {
  return '\n1 - Buscar Pokémon\n2 - Listar catálogo\n3 - Remover Pokémon\n0 - Sair\n\nInforme a opção desejada: ';
}

export function formatErrorMessage(message: string): string {
  return `Erro: ${message}`;
}
