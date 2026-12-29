import { expect, inject, test } from "vitest";

test("GET /api/v1/status retorna a data atual e os dados do banco", async () => {
  const inicio = Date.now();
  const resposta = await fetch(`${inject("url")}/api/v1/status`);

  expect(resposta.status).toBe(200);

  const corpo = await resposta.json();
  expect(corpo).toEqual({
    updated_at: new Date(corpo.updated_at).toISOString(),
    dependencies: {
      database: {
        version: "19.0",
        max_connections: 100,
        opened_connections: 1,
      },
    },
  });
  expect(Date.parse(corpo.updated_at)).toBeGreaterThanOrEqual(inicio);
});

test("GET /api/v1/status responde", async () => {
  await fetch(`${inject("url")}/api/v1/status`);
});
