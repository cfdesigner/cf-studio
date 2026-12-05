import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { TituloLaranja } from "../../design-systems/cfdesigner/efeitos";

// Título laranja. 1080x1920, 30 fps. Material em public/entrada/titulolaranja/ (não versionado):
// base.mp4, voz.wav.
const f = (n: string) => staticFile(`entrada/titulolaranja/${n}`);
export const LARANJA_FRAMES = 214;

export const TituloLaranjaDemo: React.FC = () => (
  <AbsoluteFill>
    <TituloLaranja
      video={f("base.mp4")}
      frases={[
        { de: 8, ate: 44, pequeno: "para criar um", grande: "Bom vídeo", tam: 232 },
        { de: 45, ate: 90, pequeno: "você precisa de", grande: "Três coisas", tam: 204 },
      ]}
      blocos={[
        { texto: "Referência", em: 94 },
        { texto: "Direção", em: 121 },
        { texto: "Consistência", em: 145 },
      ]}
      sai={174}
    />
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
