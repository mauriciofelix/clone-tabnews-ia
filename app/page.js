import { Suspense } from "react";
import { prefetchDNS } from "react-dom";
import Confetti from "./confetti";

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new",
      { next: { revalidate: 60 } },
    );
    return Number(resposta.headers.get("x-pagination-total-rows"));
  } catch {
    // Se a API falhar, a página é exibida sem o total.
    return 0;
  }
}

async function TotalDeConteudos() {
  const total = await buscarTotalDeConteudos();
  if (!total) return null;

  return (
    <p className="contador">
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos já publicados
    </p>
  );
}

export default function Home() {
  prefetchDNS("https://www.tabnews.com.br");

  return (
    <main>
      <Confetti />
      <h1>Em Construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <Suspense>
        <TotalDeConteudos />
      </Suspense>
      <a className="botao" href="https://www.tabnews.com.br">
        Visitar o TabNews
      </a>
    </main>
  );
}
