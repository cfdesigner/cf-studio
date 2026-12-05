import React from "react";
import { Capitulo } from "../../design-systems/cfdesigner/motion";

// Motion graphics "capitulo". 1080x1920, 30 fps, 4 s.
export const CAPITULO_FRAMES = 120;

export const CapituloDemo: React.FC<{ versao?: "preto" | "creme" }> = ({ versao }) => (
  <Capitulo numero="01" linha1="A primeira" palavra="ideia" versao={versao} />
);
