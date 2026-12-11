# Calculadora com testes de mutação (Mutineer)

Projeto de estudo que usa o [Jest](https://jestjs.io/) para testes unitários e o [Mutineer](https://www.npmjs.com/package/@mutineerjs/mutineer) para testes de mutação em uma calculadora simples.

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- [Git](https://git-scm.com/)

Para verificar se estão instalados, execute no terminal:

```bash
node -v
npm -v
git --version
```

## Instalação

Clone o repositório

```bash
git clone https://github.com/castrothais/TesteDeMutacao.git
```

Acesse a pasta do projeto

```bash
cd TesteDeMutacao
```

Instale as dependências

```bash
npm install
```

As configurações do Babel (`babel.config.cjs`) e do Mutineer (`mutineer.config.js`) já estão no repositório. O Babel é necessário porque o projeto usa ESM (`import`/`export`) e, sem ele, o Jest não consegue carregar os testes.

## Executando o projeto

Rodar os testes unitários:

```bash
npm test
```

Rodar os testes de mutação:

```bash
npm run mutineer
```

Quando aparecer o menu de opções, escolha `1` para rodar no projeto inteiro.

## Estrutura do projeto

```
.
├── src/                  # Código-fonte (calculadora)
├── tests/                # Testes com Jest
├── babel.config.cjs
├── mutineer.config.js
└── package.json
```
