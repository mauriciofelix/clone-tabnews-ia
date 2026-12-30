# clone-tabnews-ia

Implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), utilizando agentes de IA.

O projeto acompanha as aulas do curso: siga a ordem delas e não adiante funcionalidades que ainda não foram pedidas.

## Tecnologias

- Next.js (App Router) e React
- JavaScript, sem TypeScript
- npm, com a versão do Next.js fixada em `package.json`: não a atualize sem confirmar com o usuário

## Comandos

- `npm run dev`: servidor de desenvolvimento, na porta 3000
- `npm run build`: build de produção
- `npm start`: executa o build de produção
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier

## Convenções

- Siga o que a aula pede por completo, sem cortar nem acrescentar.
- Siga as convenções modernas do Next.js.
- Textos do site e mensagens de commit em português do Brasil.

## Fluxo de trabalho (GitHub Flow)

- Nunca faça commit direto na `main`. Antes de começar, atualize a `main` (`git checkout main && git pull`) e crie uma branch nova a partir dela.
- Faça os commits na branch, dê push e abra um Pull Request para a `main`.
- Depois do merge, apague a branch remota e a local, e volte para a `main` atualizada.

## Testes

- Toda rota precisa de um teste E2E, que acessa o servidor e o banco de verdade, sem mocks.
- `npm test` sobe o Postgres no Docker, faz o build e roda os testes de `tests/`.
- O `tests/global-setup.js` carrega o `.env.development`, espera o Postgres responder, sobe o servidor de produção em uma porta livre e o desliga no fim. Os testes recebem o endereço dele com `inject("url")`.
