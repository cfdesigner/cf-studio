import React from "react";
import { Numero } from "../../design-systems/cfdesigner/motion";

// Motion graphics "numero". 1080x1920, 30 fps, 4 s.
export const NUMERO_FRAMES = 120;

export const NumeroDemo: React.FC<{ versao?: "preto" | "creme" }> = ({ versao }) => (
  <Numero valor={20} destaque="efeitos" complemento="prontos para usar" versao={versao} />
);
