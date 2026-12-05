import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Moldura } from "../../design-systems/cfdesigner/efeitos";

// Moldura. 1080x1920, 30 fps. Material em public/entrada/moldura/ (não versionado):
// base.mp4, voz.wav.
const f = (n: string) => staticFile(`entrada/moldura/${n}`);
export const MOLDURA_FRAMES = 214;

export const MolduraDemo: React.FC = () => (
  <AbsoluteFill>
    <Moldura
      video={f("base.mp4")}
      titulos={[
        { de: 10, ate: 44, pequeno: "para criar um", grande: "Bom vídeo" },
        { de: 45, ate: 92, pequeno: "você precisa de", grande: "Três coisas" },
      ]}
      palavras={[
        { texto: "Referência", em: 94 },
        { texto: "Direção", em: 121 },
        { texto: "Consistência", em: 145 },
      ]}
      sai={174}
    />
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
