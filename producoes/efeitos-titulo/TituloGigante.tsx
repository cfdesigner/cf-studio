import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { TituloGigante as Efeito } from "../../design-systems/cfdesigner/efeitos";
import { Legendas } from "../../design-systems/cfdesigner/components/Legendas";
import type { Caption } from "../../tecnicas/legendas/texto";

// Efeito título gigante: "BOM" atrás, "VÍDEO" na frente. 1080x1920, 30 fps, 3 s.
// Material em public/entrada/titulo/ (não versionado): base.mp4, voz.wav, pessoa/001.png...
const f = (n: string) => staticFile(`entrada/titulo/${n}`);
export const TITULO_FRAMES = 90;

const falas = (l: [string, number, number][]): Caption[] =>
  l.map(([text, startMs, endMs]) => ({ text: ` ${text}`, startMs, endMs, timestampMs: null, confidence: null }));
const antes = falas([["Para", 0, 267], ["criar", 267, 533], ["um", 533, 667]]);
const depois = falas([["você", 1480, 1600], ["precisa", 1600, 2000], ["de", 2000, 2100], ["três", 2100, 2400], ["coisas", 2400, 2900]]);

export const TituloGigante: React.FC = () => (
  <AbsoluteFill>
    <Efeito
      video={f("base.mp4")}
      pessoa="entrada/titulo/pessoa"
      quadros={90}
      atras={{ texto: "BOM", entra: 18, tamanho: 660, topo: 70 }}
      frente={{ texto: "VÍDEO", entra: 25, tamanho: 500, topo: 1370 }}
      sai={46}
    />
    <Sequence durationInFrames={20}>
      <Legendas captions={antes} />
    </Sequence>
    <Sequence from={52}>
      <Sequence from={-52}>
        <Legendas captions={depois} />
      </Sequence>
    </Sequence>
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
