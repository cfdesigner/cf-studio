import React from "react";
import { Ranking } from "../../design-systems/cfdesigner/motion";

// Motion graphics "ranking". 1080x1920, 30 fps, 4 s. Texto de exemplo.
export const RANKING_FRAMES = 120;

const ITENS = [
  { nome: "Gancho", extra: "os primeiros segundos" },
  { nome: "História", extra: "começo, meio e fim" },
  { nome: "Ritmo", extra: "cortes na hora certa" },
];

export const RankingDemo: React.FC<{ versao?: "preto" | "creme" }> = ({ versao }) => (
  <Ranking linha1="O que mais" destaque="engaja" itens={ITENS} versao={versao} />
);
