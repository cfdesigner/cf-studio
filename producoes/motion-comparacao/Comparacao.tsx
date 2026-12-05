import React from "react";
import { Comparacao, type ComparacaoProps } from "../../design-systems/cfdesigner/motion";

// Motion graphics "comparacao". 1080x1920, 30 fps, 4 s. Texto de exemplo.
export const COMPARACAO_FRAMES = 120;

const LADOS: ComparacaoProps["lados"] = [
  { titulo: "ANTES", itens: ["vídeo sem gancho", "texto demais", "cortes lentos"] },
  { titulo: "AGORA", itens: ["gancho no começo", "só o essencial", "ritmo de cinema"] },
];

export const ComparacaoDemo: React.FC<{ versao?: "preto" | "creme" }> = ({ versao }) => (
  <Comparacao linha1="Antes e" destaque="agora" lados={LADOS} versao={versao} />
);
