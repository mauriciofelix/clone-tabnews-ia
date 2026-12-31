import { expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

test('a home retorna 200 e mostra "Em Construção"', async () => {
  const resposta = await fetch(baseUrl);

  expect(resposta.status).toBe(200);
  expect(await resposta.text()).toContain("Em Construção");
});

test("um endereço que não existe retorna 404", async () => {
  const resposta = await fetch(`${baseUrl}/endereco-que-nao-existe`);

  expect(resposta.status).toBe(404);
});

test("tem um expect que nunca é executado", async () => {
  const response = await fetch(baseUrl);
  const statusesNaoEsperados = [];

  statusesNaoEsperados.forEach((status) => {
    expect(response.status).toBe(status);
  });
});
