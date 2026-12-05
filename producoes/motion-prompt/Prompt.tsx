import React from "react";
import { Prompt } from "../../design-systems/cfdesigner/motion";
import studio from "../../design-systems/cfdesigner/assets/imagery/studio-setup.webp";

// Motion graphics "prompt". 1080x1920, 30 fps, 4 s. Texto de exemplo e foto da marca.
export const PROMPT_FRAMES = 120;

export const PromptDemo: React.FC<{ versao?: "preto" | "creme" }> = ({ versao }) => (
  <Prompt linha1="Do texto" destaque="à cena" texto={["estúdio de edição à noite,", "luz laranja, em diagonal"]} imagem={studio} versao={versao} />
);
