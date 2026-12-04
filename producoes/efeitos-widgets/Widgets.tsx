import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { WidgetsDeVidro } from "../../design-systems/cfdesigner/efeitos";
import { Legendas } from "../../design-systems/cfdesigner/components/Legendas";
import type { Caption } from "../../tecnicas/legendas/texto";

// Widgets de vidro. 1080x1920, 30 fps. Material em public/entrada/widgets/ (não versionado):
// base.mp4, voz.wav, pessoa/, r1.jpg, r3.jpg, r4.jpg, dir.jpg, c1.jpg a c3.jpg.
const f = (n: string) => staticFile(`entrada/widgets/${n}`);
export const WIDGETS_FRAMES = 214;

const falas: Caption[] = (
  [["Para", 0, 267], ["criar", 267, 533], ["um", 533, 667], ["bom", 667, 900], ["vídeo,", 900, 1400],
    ["você", 1480, 1600], ["precisa", 1600, 2000], ["de", 2000, 2100], ["três", 2100, 2400], ["coisas", 2400, 2900]] as const
).map(([t, startMs, endMs]) => ({ text: ` ${t}`, startMs, endMs, timestampMs: null, confidence: null }));
export const Widgets: React.FC = () => (
  <AbsoluteFill>
    <WidgetsDeVidro
      video={f("base.mp4")}
      pessoa="entrada/widgets/pessoa"
      quadros={130}
      recorteDe={84}
      referencia={{ titulo: "Referência", entra: 92, imagens: [f("r1.jpg"), f("r3.jpg"), f("r4.jpg")] }}
      direcao={{ titulo: "Direção", entra: 119, imagem: f("dir.jpg") }}
      consistencia={{ titulo: "Consistência", entra: 143, imagens: [f("c1.jpg"), f("c2.jpg"), f("c3.jpg")] }}
      sai={196}
    />
    <Sequence durationInFrames={90}>
      <Legendas captions={falas} />
    </Sequence>
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
