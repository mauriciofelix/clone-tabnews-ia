import { spawn } from "node:child_process";
import { afterAll, beforeAll, expect, test } from "vitest";

let servidor;
let url;

beforeAll(async () => {
  // A porta 0 faz o sistema escolher uma porta livre.
  servidor = spawn(
    "node",
    ["node_modules/next/dist/bin/next", "start", "-p", "0"],
    {
      env: { ...process.env, NODE_ENV: "production" },
    },
  );

  url = await new Promise((resolve, reject) => {
    let saida = "";
    const lerSaida = (dados) => {
      saida += dados;
      const endereco = saida.match(/http:\/\/localhost:\d+/);
      if (endereco && saida.includes("Ready")) resolve(endereco[0]);
    };
    servidor.stdout.on("data", lerSaida);
    servidor.stderr.on("data", lerSaida);
    servidor.on("exit", () =>
      reject(new Error(`O servidor não ligou: ${saida}`)),
    );
  });
});

afterAll(async () => {
  if (servidor.exitCode !== null) return;
  const desligado = new Promise((resolve) => servidor.on("exit", resolve));
  servidor.kill();
  await desligado;
});

test('a home retorna 200 e mostra "Em Construção"', async () => {
  const resposta = await fetch(url);

  expect(resposta.status).toBe(200);
  expect(await resposta.text()).toContain("Em Construção");
});

test("um endereço que não existe retorna 404", async () => {
  const resposta = await fetch(`${url}/endereco-que-nao-existe`);

  expect(resposta.status).toBe(404);
});
