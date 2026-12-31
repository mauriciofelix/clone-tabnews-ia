# clone-tabnews-ia

Implementação do [TabNews](https://tabnews.com.br) para o [curso.dev](https://curso.dev), utilizando agentes de IA.

O projeto acompanha as aulas do curso: siga a ordem delas e não adiante funcionalidades que ainda não foram pedidas.

## Tecnologias

- Next.js (App Router) e React
- JavaScript, sem TypeScript
- npm, com a versão do Next.js fixada em `package.json`: não a atualize sem confirmar com o usuário

## Comandos

```bash
npm run dev     # servidor de desenvolvimento, na porta 3000
npm run build   # build de produção
npm start       # executa o build de produção
npm run lint    # verifica o código com o ESLint
npm run format  # formata os arquivos com Prettier

npm run services:up    # sobe o Postgres local (Docker, infra/compose.yaml)
npm run services:stop  # para o container
npm run services:down  # remove o container
```

Credenciais do banco local ficam em `.env.development`.

## Convenções

- Siga o que a aula pede por completo, sem cortar nem acrescentar.
- Siga as convenções modernas do Next.js.
- Textos do site e mensagens de commit em português do Brasil.

## Testes

- **Toda rota precisa de um teste E2E.** O teste deve fazer requisições HTTP
  ao servidor de verdade (`next start`) e usar o banco de dados de verdade
  (Postgres no Docker) — nada de mocks do servidor ou do banco.
- Os testes ficam em `tests/**/*.test.js` (Vitest). O `tests/global-setup.js`
  carrega o `.env.development`, espera o banco responder, sobe o servidor e
  expõe a URL via `inject("baseUrl")`.
- `npm test` sobe o Postgres, faz o build e roda os testes.

## Fluxo de trabalho (GitHub Flow)

- Nunca faça commit direto na `main`. Antes de começar, atualize a `main` (`git checkout main && git pull`) e crie uma branch nova a partir dela.
- Faça os commits na branch, dê push e abra um Pull Request para a `main`.
- Depois do merge, apague a branch remota e a local, e volte para a `main` atualizada.
