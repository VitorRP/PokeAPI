import { Pokemon } from '../models/Pokemon';

export function formatPokemonLine(pokemon: Pokemon): string {
  return `#${String(pokemon.id)} - ${pokemon.name} | Tipos: ${pokemon.types.join(', ')} | Altura: ${String(pokemon.height)} | Peso: ${String(pokemon.weight)}`;
}

export function formatMainMenu(): string {
  return '\n1 - Buscar Pokemon\n2 - Listar catálogo\n3 - Remover Pokemon\n0 - Sair\n';
}

export function formatErrorMessage(message: string): string {
  return `Erro: ${message}`;
}
