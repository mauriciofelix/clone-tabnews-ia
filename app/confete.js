"use client";

import dynamic from "next/dynamic";

// O tamanho do confete depende da janela, que não existe no servidor.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  return <ReactConfetti recycle={false} />;
}
