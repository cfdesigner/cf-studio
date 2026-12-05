import React from "react";
import { Grafico } from "../../design-systems/cfdesigner/motion";

// Motion graphics "grafico". 1080x1920, 30 fps, 4 s. Dados de exemplo.
export const GRAFICO_FRAMES = 120;

const DADOS = [
  { rotulo: "JUL", valor: 20 },
  { rotulo: "AGO", valor: 34 },
  { rotulo: "SET", valor: 46 },
  { rotulo: "OUT", valor: 68 },
  { rotulo: "NOV", valor: 100 },
];

export const GraficoDemo: React.FC<{ versao?: "preto" | "creme" }> = ({ versao }) => (
  <Grafico linha1="Seu alcance" destaque="cresceu" dados={DADOS} selo="5x" complemento="em 5 meses" versao={versao} />
);
