import { spawn } from "node:child_process";
import { setTimeout } from "node:timers/promises";
import { query } from "../infra/database.js";

async function esperarPostgres() {
  const limite = Date.now() + 30_000;

  while (true) {
    try {
      return await query("SELECT 1");
    } catch (erro) {
      if (Date.now() > limite) {
        throw new Error("O Postgres não respondeu em 30 segundos", {
          cause: erro,
        });
      }
      await setTimeout(500);
    }
  }
}

// Liga o servidor de produção uma vez para todos os testes e desliga no fim.
export default async function setup({ provide }) {
  // O next start não lê o .env.development, que tem o endereço do banco local.
  process.loadEnvFile(".env.development");
  await esperarPostgres();

  // A porta 0 faz o sistema escolher uma porta livre.
  const servidor = spawn(
    "node",
    ["node_modules/next/dist/bin/next", "start", "-p", "0"],
    { env: { ...process.env, NODE_ENV: "production" } },
  );

  const url = await new Promise((resolve, reject) => {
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

  provide("baseUrl", url);

  return async () => {
    if (servidor.exitCode !== null) return;
    const desligado = new Promise((resolve) => servidor.on("exit", resolve));
    servidor.kill();
    await desligado;
  };
}
