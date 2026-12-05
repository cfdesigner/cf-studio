import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { BarraDeEnvio } from "../../design-systems/cfdesigner/efeitos";

// Barra de envio. 1080x1920, 30 fps. Material em public/entrada/barra/ (não versionado):
// base.mp4, voz.wav.
const f = (n: string) => staticFile(`entrada/barra/${n}`);
export const BARRA_FRAMES = 214;

export const BarraDemo: React.FC = () => (
  <AbsoluteFill>
    <BarraDeEnvio
      video={f("base.mp4")}
      texto="criar um bom vídeo"
      painelTitulo="Três coisas"
      marcos={[
        { texto: "Referência", em: 94 },
        { texto: "Direção", em: 121 },
        { texto: "Consistência", em: 145 },
      ]}
      sai={174}
    />
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
