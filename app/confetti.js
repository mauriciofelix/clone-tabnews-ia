"use client";

import dynamic from "next/dynamic";
import { useEffect, useState, useSyncExternalStore } from "react";

// Depois desse tempo, as últimas peças caem e o confete sai da página.
const DURACAO = 8000;
const MENOS_MOVIMENTO = "(prefers-reduced-motion: reduce)";

// Só é baixado depois do carregamento inicial da página.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

// Atualiza o tamanho no máximo uma vez por quadro.
function acompanharJanela(atualizar) {
  let quadro;
  const aoRedimensionar = () => {
    cancelAnimationFrame(quadro);
    quadro = requestAnimationFrame(atualizar);
  };

  window.addEventListener("resize", aoRedimensionar);
  return () => {
    cancelAnimationFrame(quadro);
    window.removeEventListener("resize", aoRedimensionar);
  };
}

function acompanharMovimento(atualizar) {
  const preferencia = window.matchMedia(MENOS_MOVIMENTO);
  preferencia.addEventListener("change", atualizar);
  return () => preferencia.removeEventListener("change", atualizar);
}

export default function Confetti() {
  const [caindo, setCaindo] = useState(true);
  const [terminou, setTerminou] = useState(false);
  const largura = useSyncExternalStore(
    acompanharJanela,
    () => window.innerWidth,
    () => 0,
  );
  const altura = useSyncExternalStore(
    acompanharJanela,
    () => window.innerHeight,
    () => 0,
  );
  // No servidor o confete não é renderizado.
  const menosMovimento = useSyncExternalStore(
    acompanharMovimento,
    () => window.matchMedia(MENOS_MOVIMENTO).matches,
    () => true,
  );

  useEffect(() => {
    const temporizador = setTimeout(() => setCaindo(false), DURACAO);
    return () => clearTimeout(temporizador);
  }, []);

  if (terminou || menosMovimento) return null;

  return (
    <ReactConfetti
      width={largura}
      height={altura}
      numberOfPieces={400}
      recycle={caindo}
      onConfettiComplete={() => setTerminou(true)}
    />
  );
}
