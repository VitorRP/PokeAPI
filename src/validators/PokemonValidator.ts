import { BaseValidator } from './base-validator';
import { Pokemon } from '../models/Pokemon';

export class PokemonValidator extends BaseValidator {
  static validateSearchTerm(value: unknown): string {
    if (!this.isString(value)) {
      throw new Error('Pokemon informado inválido.');
    }

    const searchTerm = value.trim().toLowerCase();

    if (searchTerm.length === 0) {
      throw new Error('Informe o nome ou ID do Pokemon.');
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
      !this.isArray(value.types)
    ) {
      throw new Error('Resposta da PokeAPI incompleta.');
    }

    const types = value.types.map((item) => {
      if (!this.isObject(item) || !this.isObject(item.type)) {
        throw new Error('Tipo do Pokemon inválido.');
      }

      if (!this.isString(item.type.name)) {
        throw new Error('Nome do tipo do Pokemon inválido.');
      }

      return item.type.name;
    });

    return new Pokemon(value.id, value.name, value.height, value.weight, types);
  }

  static validateStoredPokemon(value: unknown): Pokemon {
    if (!this.isObject(value)) {
      throw new Error('Pokemon salvo inválido.');
    }

    if (
      !this.isNumber(value.id) ||
      !this.isString(value.name) ||
      !this.isNumber(value.height) ||
      !this.isNumber(value.weight) ||
      !this.isArray(value.types) ||
      !value.types.every((type) => this.isString(type))
    ) {
      throw new Error('Pokemon salvo inválido.');
    }

    return new Pokemon(
      value.id,
      value.name,
      value.height,
      value.weight,
      value.types,
    );
  }
}
