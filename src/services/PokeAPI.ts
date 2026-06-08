import { Pokemon } from '../models/Pokemon';
import { PokemonValidator } from '../validators/PokemonValidator';

export class PokeApiService {
  private pokeApiBaseUrl = 'https://pokeapi.co/api/v2/pokemon';

  async buscarPokemon(nameOrId: string): Promise<Pokemon> {
    try {
      const response = await fetch(`${this.pokeApiBaseUrl}/${nameOrId}`);

      switch (response.status) {
        case 200:
          return PokemonValidator.validateApiResponse(await response.json());
        case 404:
          throw new Error(`Pokémon não encontrado: ${nameOrId}`);
        default:
          throw new Error(
            `Não foi possível buscar o Pokémon. Status: ${String(response.status)}`,
          );
      }
    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }

      throw new Error('Falha de conexão com a PokeAPI.');
    }
  }
}
