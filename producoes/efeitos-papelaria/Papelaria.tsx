import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Papelaria } from "../../design-systems/cfdesigner/efeitos";
import { Legendas } from "../../design-systems/cfdesigner/components/Legendas";
import type { Caption } from "../../tecnicas/legendas/texto";

// Papelaria. 1080x1920, 30 fps. Material em public/entrada/papel/ (não versionado):
// base.mp4, voz.wav, pessoa/, r1.jpg, dir.jpg, c1.jpg a c3.jpg.
const f = (n: string) => staticFile(`entrada/papel/${n}`);
export const PAPEL_FRAMES = 214;

const falas: Caption[] = (
  [["Para", 0, 267], ["criar", 267, 533], ["um", 533, 667], ["bom", 667, 900], ["vídeo,", 900, 1400],
    ["você", 1480, 1600], ["precisa", 1600, 2000], ["de", 2000, 2100], ["três", 2100, 2400], ["coisas", 2400, 2900]] as const
).map(([t, startMs, endMs]) => ({ text: ` ${t}`, startMs, endMs, timestampMs: null, confidence: null }));
export const PapelariaDemo: React.FC = () => (
  <AbsoluteFill>
    <Papelaria
      video={f("base.mp4")}
      pessoa="entrada/papel/pessoa"
      quadros={130}
      recorteDe={84}
      referencia={{ titulo: "referência", entra: 92, imagem: f("r1.jpg") }}
      direcao={{ titulo: "direção", entra: 119, imagem: f("dir.jpg") }}
      consistencia={{ titulo: "consistência", entra: 143, imagens: [f("c1.jpg"), f("c2.jpg"), f("c3.jpg")] }}
      entra={87}
      sai={174}
    />
    <Sequence durationInFrames={87}>
      <Legendas captions={falas} />
    </Sequence>
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
