import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { LinhaDoTempo2 } from "../../design-systems/cfdesigner/efeitos";
import { Legendas } from "../../design-systems/cfdesigner/components/Legendas";
import type { Caption } from "../../tecnicas/legendas/texto";
import onda from "./onda.json";

// Linha do tempo 2. 1080x1920, 30 fps. Material em public/entrada/linha2/ (não versionado):
// base.mp4, voz.wav, pessoa/ (recorte a partir de 2,8 s), midia/, monitor.mp4, clipe/.
const f = (n: string) => staticFile(`entrada/linha2/${n}`);
export const LINHA2_FRAMES = 214;

const falas: Caption[] = (
  [["Para", 0, 267], ["criar", 267, 533], ["um", 533, 667], ["bom", 667, 900], ["vídeo,", 900, 1400],
    ["você", 1480, 1600], ["precisa", 1600, 2000], ["de", 2000, 2100], ["três", 2100, 2400], ["coisas", 2400, 2900]] as const
).map(([t, startMs, endMs]) => ({ text: ` ${t}`, startMs, endMs, timestampMs: null, confidence: null }));

export const LinhaEditor: React.FC = () => (
  <AbsoluteFill>
    <LinhaDoTempo2
      video={f("base.mp4")}
      pessoa="entrada/linha2/pessoa"
      quadros={130}
      recorteDe={84}
      midia="entrada/linha2/midia"
      monitor="entrada/linha2/monitor.mp4"
      clipes="entrada/linha2/clipe"
      totalClipes={13}
      onda={onda}
      blocos={["Referência", "Direção", "Consistência"]}
      em={[95, 122, 146]}
      entra={87}
      sai={196}
    />
    <Sequence durationInFrames={87}>
      <Legendas captions={falas} />
    </Sequence>
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
