import React from "react";
import { Frase } from "../../design-systems/cfdesigner/motion";

// Motion graphics "frase". 1080x1920, 30 fps, 4 s.
export const FRASE_FRAMES = 120;

export const FraseDemo: React.FC<{ versao?: "preto" | "creme" }> = ({ versao }) => (
  <Frase linhas={["O segredo", "é estar"]} gigante="SEMPRE" destaque="observando" versao={versao} />
);
