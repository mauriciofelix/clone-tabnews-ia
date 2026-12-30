import { Client } from "pg";

export async function query(consulta) {
  const client = new Client(configurarConexao());

  try {
    await client.connect();
    return await client.query(consulta);
  } finally {
    await client.end();
  }
}

function configurarConexao() {
  // Bancos na nuvem, como o Neon, entregam o endereço completo e exigem SSL.
  if (process.env.DATABASE_URL) {
    return { connectionString: process.env.DATABASE_URL, ssl: true };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
  };
}
