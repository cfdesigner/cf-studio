import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { LinhaDoTempo1 } from "../../design-systems/cfdesigner/efeitos";
import { Legendas } from "../../design-systems/cfdesigner/components/Legendas";
import type { Caption } from "../../tecnicas/legendas/texto";

// Linha do tempo 1. 1080x1920, 30 fps. Material em public/entrada/linha/ (não versionado): base.mp4, voz.wav.
const f = (n: string) => staticFile(`entrada/linha/${n}`);
export const LINHA_FRAMES = 214;

const falas: Caption[] = (
  [["Para", 0, 267], ["criar", 267, 533], ["um", 533, 667], ["bom", 667, 900], ["vídeo,", 900, 1400],
    ["você", 1480, 1600], ["precisa", 1600, 2000], ["de", 2000, 2100], ["três", 2100, 2400], ["coisas", 2400, 2900]] as const
).map(([t, startMs, endMs]) => ({ text: ` ${t}`, startMs, endMs, timestampMs: null, confidence: null }));

export const LinhaDoTempo: React.FC = () => (
  <AbsoluteFill>
    <OffthreadVideo muted src={f("base.mp4")} />
    <Sequence durationInFrames={87}>
      <Legendas captions={falas} />
    </Sequence>
    <LinhaDoTempo1
      entra={87}
      sai={200}
      passos={[
        { texto: "Referência", em: 95 },
        { texto: "Direção", em: 122 },
        { texto: "Consistência", em: 146 },
      ]}
    />
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
