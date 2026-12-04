import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { LinhaDoTempo2 } from "../../design-systems/cfdesigner/efeitos";
import { Legendas } from "../../design-systems/cfdesigner/components/Legendas";
import type { Caption } from "../../tecnicas/legendas/texto";
import onda from "./onda.json";

// Linha do tempo 2. 1080x1920, 30 fps. Material em public/entrada/linha2/ (não versionado):
// base.mp4, voz.wav, pessoa/ (recorte a partir de 2,8 s), mini/01.jpg...
const f = (n: string) => staticFile(`entrada/linha2/${n}`);
export const LINHA2_FRAMES = 214;

const falas: Caption[] = (
  [["Para", 0, 267], ["criar", 267, 533], ["um", 533, 667], ["bom", 667, 900], ["vídeo,", 900, 1400],
    ["você", 1480, 1600], ["precisa", 1600, 2000], ["de", 2000, 2100], ["três", 2100, 2400], ["coisas", 2400, 2900]] as const
).map(([t, startMs, endMs]) => ({ text: ` ${t}`, startMs, endMs, timestampMs: null, confidence: null }));

export const LinhaEdicao: React.FC = () => (
  <AbsoluteFill>
    <OffthreadVideo muted src={f("base.mp4")} />
    <LinhaDoTempo2
      pessoa="entrada/linha2/pessoa"
      quadros={130}
      recorteDe={84}
      miniaturas="entrada/linha2/mini"
      totalMiniaturas={21}
      onda={onda.slice(130)}
      blocos={["Referência", "Direção", "Consistência"]}
      passagem={{ quadros: [87, 96, 116, 125, 140, 149, 200], posicoes: [-330, -50, 60, 482, 592, 1014, 1214] }}
      entra={87}
      sai={200}
    />
    <Sequence durationInFrames={87}>
      <Legendas captions={falas} />
    </Sequence>
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
