import React from "react";
import { Passos } from "../../design-systems/cfdesigner/motion";

// Motion graphics "passos". 1080x1920, 30 fps, 4 s. Texto de exemplo.
export const PASSOS_FRAMES = 120;

const LISTA = [
  { nome: "Roteiro", extra: "a ideia no papel" },
  { nome: "Cenas", extra: "imagens e clipes" },
  { nome: "Edição", extra: "ritmo, cor e som" },
];

export const PassosDemo: React.FC<{ versao?: "preto" | "creme" }> = ({ versao }) => (
  <Passos linha1="Como nasce" destaque="um vídeo" passos={LISTA} versao={versao} />
);
