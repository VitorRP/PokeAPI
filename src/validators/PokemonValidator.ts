import { BaseValidator } from './base-validator';
import { Pokemon } from '../models/Pokemon';

export class PokemonValidator extends BaseValidator {
  static validateSearchTerm(value: unknown): string {
    if (!this.isString(value)) {
      throw new Error('Pokémon informado inválido.');
    }

    const searchTerm = value.trim().toLowerCase();

    if (searchTerm.length === 0) {
      throw new Error('Informe o nome ou ID do Pokémon.');
    }

    return searchTerm;
  }

  static validateApiResponse(value: unknown): Pokemon {
    if (!this.isObject(value)) {
      throw new Error('Resposta da PokeAPI inválida.');
    }

    if (
      !this.isNumber(value.id) ||
      !this.isString(value.name) ||
      !this.isNumber(value.height) ||
      !this.isNumber(value.weight) ||
      !this.isArray(value.types) ||
      !this.isArray(value.stats)
    ) {
      throw new Error('Resposta da PokeAPI incompleta.');
    }

    const types = value.types.map((item) => {
      if (!this.isObject(item) || !this.isObject(item.type)) {
        throw new Error('Tipo do Pokémon inválido.');
      }

      if (!this.isString(item.type.name)) {
        throw new Error('Nome do tipo do Pokémon inválido.');
      }

      return item.type.name;
    });

    const health = this.findStatValue(value.stats, 'hp');
    const attack = this.findStatValue(value.stats, 'attack');

    return new Pokemon(
      value.id,
      value.name,
      value.height,
      value.weight,
      types,
      health,
      attack,
    );
  }

  static validateStoredPokemon(value: unknown): Pokemon {
    if (!this.isObject(value)) {
      throw new Error('Pokémon salvo inválido.');
    }

    if (
      !this.isNumber(value.id) ||
      !this.isString(value.name) ||
      !this.isNumber(value.height) ||
      !this.isNumber(value.weight) ||
      !this.isNumber(value.health) ||
      !this.isNumber(value.attack) ||
      !this.isArray(value.types) ||
      !value.types.every((type) => this.isString(type))
    ) {
      throw new Error('Pokémon salvo inválido.');
    }

    return new Pokemon(
      value.id,
      value.name,
      value.height,
      value.weight,
      value.types,
      value.health,
      value.attack,
    );
  }

  private static findStatValue(stats: unknown[], statName: string): number {
    const stat = stats.find((item) => {
      if (!this.isObject(item) || !this.isObject(item.stat)) {
        return false;
      }

      return item.stat.name === statName;
    });

    if (!this.isObject(stat) || !this.isNumber(stat.base_stat)) {
      throw new Error(`Status ${statName} do Pokémon inválido.`);
    }

    return stat.base_stat;
  }
}
