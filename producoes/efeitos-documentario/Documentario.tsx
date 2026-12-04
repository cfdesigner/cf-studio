import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Documentario } from "../../design-systems/cfdesigner/efeitos";

// Documentário. 1080x1920, 30 fps. Material em public/entrada/doc/ (não versionado):
// base.mp4, voz.wav, ref.mp4, dir.mp4, con.mp4.
const f = (n: string) => staticFile(`entrada/doc/${n}`);
export const DOC_FRAMES = 214;

export const DocumentarioDemo: React.FC = () => (
  <AbsoluteFill>
    <Documentario
      video={f("base.mp4")}
      capitulo={{ numero: "Capítulo 1", titulo: "Um bom vídeo" }}
      legendas={[
        { de: 0, ate: 42, texto: "Para criar um bom vídeo," },
        { de: 44, ate: 90, texto: "você precisa de três coisas" },
      ]}
      cenas={[
        { de: 92, ate: 119, video: f("ref.mp4"), titulo: "Referência" },
        { de: 119, ate: 143, video: f("dir.mp4"), titulo: "Direção", baixa: 90 },
        { de: 143, ate: 174, video: f("con.mp4"), titulo: "Consistência" },
      ]}
      sai={174}
    />
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
