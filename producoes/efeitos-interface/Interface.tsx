import React from "react";
import { AbsoluteFill, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { InterfaceApp } from "../../design-systems/cfdesigner/efeitos";

// Interface de app. 1080x1920, 30 fps. Material em public/entrada/interface/ (não versionado):
// base.mp4, voz.wav, r1.jpg, dir.jpg, c2.jpg.
const f = (n: string) => staticFile(`entrada/interface/${n}`);
export const INTERFACE_FRAMES = 214;

export const Interface: React.FC = () => (
  <AbsoluteFill>
    <InterfaceApp
      video={f("base.mp4")}
      pergunta="Como criar um bom vídeo?"
      envia={68}
      itens={[
        { texto: "Referência", em: 95, imagem: f("r1.jpg") },
        { texto: "Direção", em: 122, imagem: f("dir.jpg") },
        { texto: "Consistência", em: 146, imagem: f("c2.jpg") },
      ]}
      sai={174}
    />
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
