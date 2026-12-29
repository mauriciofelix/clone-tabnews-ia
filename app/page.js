import Confete from "./confete";

async function buscarTotalDeConteudos() {
  const resposta = await fetch(
    "https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1",
    { next: { revalidate: 60 } },
  );
  return Number(resposta.headers.get("x-pagination-total-rows"));
}

export default async function Home() {
  // Se a API falhar, a página é exibida sem o total.
  const total = await buscarTotalDeConteudos().catch(() => 0);

  return (
    <main>
      <Confete />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      {total > 0 && (
        <p>
          <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados
          no TabNews
        </p>
      )}
      <a href="https://www.tabnews.com.br">Acessar o site oficial</a>
    </main>
  );
}
