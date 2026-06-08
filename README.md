# Pokédex TypeScript Lite

## Sobre o projeto

O Pokédex TypeScript Lite é uma aplicação simples em Node.js com TypeScript que consulta dados de Pokémon na PokeAPI e organiza alguns resultados em um catálogo local salvo em arquivo JSON durante a execução do programa.

## Objetivo

Praticar os principais conceitos do Módulo 01:

- Node.js;
- JavaScript no back-end;
- TypeScript;
- interfaces;
- funções tipadas;
- arrays;
- objetos;
- JSON;
- métodos de array;
- classes;
- async/await;
- fetch;
- tratamento de erros;
- GitHub;
- GitFlow;
- Kanban.

## Tecnologias utilizadas

- Node.js
- TypeScript
- TSX
- PokeAPI
- Git
- GitHub

## Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- Node.js
- npm
- Git

## Como instalar

Clone o repositório:

```bash
git clone LINK_DO_REPOSITORIO
```

Acesse a pasta do projeto:

```bash
cd PokeApi
```

Instale as dependências:

```bash
npm install
```

## Como executar

Execute o projeto em ambiente de desenvolvimento:

```bash
npm run dev
```

Para compilar o projeto:

```bash
npm run build
```

Para executar o projeto compilado:

```bash
npm run start
```

## Estrutura do projeto

```text
PokeApi/

│

├── src/

│   ├── controllers/
│   │   └── TerminalController.ts
│   ├── models/
│   │   └── Pokemon.ts
│   ├── services/
│   │   ├── BoxService.ts
│   │   └── PokeAPI.ts
│   ├── utils/
│   │   └── textFormatters.ts
│   ├── validators/
│   │   ├── base-validator.ts
│   │   └── PokemonValidator.ts
│   └── main.ts
│

├── pc_box.json
├── package.json
├── tsconfig.json
└── README.md
```

## Funcionalidades

- Buscar Pokémon por nome ou ID
- Tratar erro de Pokémon inexistente
- Transformar resposta da API em objeto simplificado
- Adicionar Pokémon ao catálogo local
- Salvar catálogo em arquivo JSON
- Exibir vida e ataque do Pokémon
- Impedir Pokémon duplicado
- Listar catálogo
- Remover Pokémon por ID
- Exibir mensagens no terminal

## Exemplos de execução

### Busca válida

Entrada testada:

```text
pikachu
```

Saída obtida:

```text
Pokémon encontrado: pikachu
#25 - pikachu | Tipos: electric | Altura: 4 | Peso: 60 | Vida: 35 | Ataque: 55
```

### Busca inválida

Entrada testada:

```text
pokemon-inexistente
```

Saída obtida:

```text
Erro: Pokémon não encontrado: pokemon-inexistente
```

### Duplicidade

Entrada testada:

```text
adicionar pikachu duas vezes
```

Saída obtida:

```text
pikachu já está no catálogo.
```

### Remoção

Entrada testada:

```text
remover ID 25
```

Saída obtida:

```text
Pokémon removido do catálogo.
```

## Conceitos aplicados

### TypeScript

O TypeScript foi utilizado em todos os arquivos da pasta `src`, com tipagem em parâmetros, retornos de funções, classes e validação dos dados recebidos da API.

### Classe Pokemon

A classe `Pokemon` representa os dados simplificados usados no projeto: `id`, `name`, `height`, `weight`, `types`, `health` e `attack`.

### Fetch e async/await

A aplicação consulta a PokeAPI no arquivo `src/services/PokeAPI.ts`, usando `fetch` para buscar Pokémon por nome ou ID, incluindo dados de vida e ataque, e `async/await` para lidar com operações assíncronas.

### Tratamento de erros

O projeto trata Pokémon inexistente, respostas inválidas da API e falhas inesperadas usando `try/catch`, `throw new Error` e mensagens exibidas no terminal.

### Métodos de array

Foram usados métodos de array como `map`, `some`, `filter`, `forEach` e `every`.

### Classe BoxService

A classe `BoxService` é responsável por ler o arquivo `pc_box.json`, salvar Pokémon no catálogo, impedir duplicidade, listar os registros e remover Pokémon por ID.

### TerminalController

A classe `TerminalController` gerencia o menu do terminal, recebe as entradas do usuário e chama os serviços necessários para executar cada operação.

## Organização do Kanban

Link do Kanban:

COLE_AQUI_O_LINK

## Branches utilizadas

- main
- develop
- feat/pokedex
- docs/readme

## Melhorias futuras

- Criar filtros por tipo de Pokémon
- Melhorar mensagens exibidas no terminal
- Criar testes automatizados
- Criar uma API própria com Express
