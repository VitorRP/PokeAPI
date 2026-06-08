import { createInterface } from 'node:readline/promises';

import { BoxService } from '../services/BoxService';
import { PokeApiService } from '../services/PokeAPI';
import {
  formatErrorMessage,
  formatMainMenu,
  formatPokemonLine,
} from '../utils/textFormatters';
import { PokemonValidator } from '../validators/PokemonValidator';

type InterfaceConsole = ReturnType<typeof createInterface>;

export class TerminalController {
  constructor(
    private pokeApiService: PokeApiService,
    private boxService: BoxService,
    private interfaceConsole: InterfaceConsole,
  ) {}

  async iniciar(): Promise<void> {
    try {
      let continuar = true;

      console.log('POKEDEX');

      while (continuar) {
        const respostaOperacao =
          await this.interfaceConsole.question(formatMainMenu());

        switch (respostaOperacao.trim()) {
          case '1':
            await this.buscarESalvarPokemon();
            break;
          case '2':
            await this.listarCatalogo();
            break;
          case '3':
            await this.removerPokemon();
            break;
          case '0':
            continuar = false;
            console.log('Aplicação finalizada.');
            break;
          default:
            console.log('Opção invalida.');
        }
      }
    } catch (error) {
      if (error instanceof Error) {
        console.log(formatErrorMessage(error.message));
        return;
      }

      console.log(formatErrorMessage('Falha inesperada.'));
    } finally {
      this.interfaceConsole.close();
    }
  }

  private async buscarESalvarPokemon(): Promise<void> {
    const respostaBusca = await this.interfaceConsole.question(
      'Digite o nome ou ID do Pokemon:\n',
    );

    const nameOrId = PokemonValidator.validateSearchTerm(respostaBusca);
    const pokemon = await this.pokeApiService.buscarPokemon(nameOrId);

    console.log(`[OK] Pokemon encontrado: ${pokemon.name}`);
    console.log(formatPokemonLine(pokemon));

    const gravarResposta = await this.interfaceConsole.question(
      `Deseja gravar "${pokemon.name}" no arquivo? (Digite: S ou N):\n`,
    );

    if (gravarResposta.trim().toUpperCase() === 'S') {
      await this.boxService.adicionar(pokemon);
      return;
    }

    if (gravarResposta.trim().toUpperCase() === 'N') {
      console.log('Pokemon não gravado...');
      return;
    }

    console.log('Opção inválida. Pokemon não gravado...');
  }

  private async listarCatalogo(): Promise<void> {
    const pokemons = await this.boxService.listar();

    if (pokemons.length === 0) {
      console.log('Catálogo vazio.');
      return;
    }

    console.log('\nCatálogo atual:');

    pokemons.forEach((pokemon) => {
      console.log(formatPokemonLine(pokemon));
    });
  }

  private async removerPokemon(): Promise<void> {
    const respostaId = await this.interfaceConsole.question(
      'Digite o ID do Pokemon que deseja remover:\n',
    );

    const id = Number(respostaId);

    if (Number.isNaN(id)) {
      console.log('ID inválido.');
      return;
    }

    await this.boxService.remover(id);
  }
}
