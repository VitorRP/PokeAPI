import { readFile, writeFile } from 'node:fs/promises';

import { Pokemon } from '../models/Pokemon';
import { PokemonValidator } from '../validators/PokemonValidator';

const DATABASE_URL = './pc_box.json';

export class BoxService {
  async listar(): Promise<Pokemon[]> {
    return this.lerArquivo();
  }

  async adicionar(pokemon: Pokemon): Promise<void> {
    const pokemons = await this.lerArquivo();
    const pokemonExiste = pokemons.some(
      (pokemonArquivo) => pokemonArquivo.id === pokemon.id,
    );

    if (pokemonExiste) {
      console.log(`${pokemon.name} já está no catálogo.`);
      return;
    }

    pokemons.push(pokemon);
    await this.salvarArquivo(pokemons);

    console.log(`${pokemon.name} adicionado ao catálogo.`);
  }

  async remover(id: number): Promise<void> {
    const pokemons = await this.lerArquivo();
    const pokemonExiste = pokemons.some((pokemon) => pokemon.id === id);

    if (!pokemonExiste) {
      console.log('Nenhum Pokémon encontrado com esse ID.');
      return;
    }

    const pokemonsAtualizados = pokemons.filter((pokemon) => pokemon.id !== id);
    await this.salvarArquivo(pokemonsAtualizados);

    console.log('Pokémon removido do catálogo.');
  }

  private async lerArquivo(): Promise<Pokemon[]> {
    try {
      const pokemonsText = await readFile(DATABASE_URL, { encoding: 'utf-8' });
      const pokemonsJson: unknown = JSON.parse(pokemonsText);

      if (!Array.isArray(pokemonsJson)) {
        throw new Error('Arquivo pc_box.json inválido.');
      }

      return pokemonsJson.map((pokemon) =>
        PokemonValidator.validateStoredPokemon(pokemon),
      );
    } catch {
      await this.salvarArquivo([]);
      return [];
    }
  }

  private async salvarArquivo(pokemons: Pokemon[]): Promise<void> {
    await writeFile(DATABASE_URL, JSON.stringify(pokemons, null, 2), {
      encoding: 'utf-8',
    });
  }
}
