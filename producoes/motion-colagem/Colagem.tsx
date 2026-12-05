import React from "react";
import { Colagem, type ColagemProps } from "../../design-systems/cfdesigner/motion";
import studio from "../../design-systems/cfdesigner/assets/imagery/studio-setup.webp";
import timeline from "../../design-systems/cfdesigner/assets/imagery/timeline-closeup.webp";

// Motion graphics "colagem". 1080x1920, 30 fps, 4 s. Texto de exemplo e fotos da marca.
export const COLAGEM_FRAMES = 120;

const FOTOS: ColagemProps["fotos"] = [
  { src: studio },
  { src: studio, zona: [878, 95, 235] },
  { src: timeline },
  { src: studio, zona: [765, 248, 195] },
];

export const ColagemDemo: React.FC<{ versao?: "preto" | "creme" }> = ({ versao }) => (
  <Colagem linha1="Direto do" destaque="estúdio" fotos={FOTOS} etiqueta="luz, corte e som" versao={versao} />
);
