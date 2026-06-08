import { stdin, stdout } from 'node:process';
import { createInterface } from 'node:readline/promises';

import { TerminalController } from './controllers/TerminalController';
import { BoxService } from './services/BoxService';
import { PokeApiService } from './services/PokeAPI';

async function main(): Promise<void> {
  const interfaceConsole = createInterface({ input: stdin, output: stdout });
  const pokeApiService = new PokeApiService();
  const boxService = new BoxService();
  const terminalController = new TerminalController(
    pokeApiService,
    boxService,
    interfaceConsole,
  );

  await terminalController.iniciar();
}

void main();
