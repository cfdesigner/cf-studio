import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { TelasFlutuando } from "../../design-systems/cfdesigner/efeitos";
import { Legendas } from "../../design-systems/cfdesigner/components/Legendas";
import type { Caption } from "../../tecnicas/legendas/texto";

// Telas flutuando. 1080x1920, 30 fps. Material em public/entrada/telas/ (não versionado):
// base.mp4, voz.wav, pessoa/ e os clipes dos personagens.
const f = (n: string) => staticFile(`entrada/telas/${n}`);
export const TELAS_FRAMES = 214;

const falas: Caption[] = (
  [["Para", 0, 267], ["criar", 267, 533], ["um", 533, 667], ["bom", 667, 900], ["vídeo,", 900, 1400],
    ["você", 1480, 1600], ["precisa", 1600, 2000], ["de", 2000, 2100], ["três", 2100, 2400], ["coisas", 2400, 2900]] as const
).map(([t, startMs, endMs]) => ({ text: ` ${t}`, startMs, endMs, timestampMs: null, confidence: null }));
// as quatro primeiras são o fundo; as três últimas acendem com as palavras
const TELAS = [
  { video: f("lobo.mp4"), x: 70, y: 800, w: 250, gy: 38, gx: 0, em: 87 },
  { video: f("ana.mp4"), x: 1010, y: 830, w: 250, gy: -38, gx: 0, em: 89 },
  { video: f("tiao.mp4"), x: 40, y: 1170, w: 210, gy: 44, gx: -4, em: 91 },
  { video: f("pescador.mp4"), x: 1045, y: 1190, w: 210, gy: -44, gx: -4, em: 93 },
  { video: f("ormuk.mp4"), x: 205, y: 335, w: 330, gy: 24, gx: 6, em: 92, palavra: 0 },
  { video: f("faisca.mp4"), x: 875, y: 335, w: 330, gy: -24, gx: 6, em: 119, palavra: 1 },
  { video: f("zulmira.mp4"), x: 540, y: 235, w: 290, gy: 0, gx: 10, em: 143, palavra: 2 },
];

export const Telas: React.FC = () => (
  <AbsoluteFill>
    <TelasFlutuando
      video={f("base.mp4")}
      pessoa="entrada/telas/pessoa"
      quadros={130}
      recorteDe={84}
      telas={TELAS}
      palavras={[{ texto: "Referência", em: 95 }, { texto: "Direção", em: 122 }, { texto: "Consistência", em: 146 }]}
      entra={87}
      sai={174}
    />
    <Sequence durationInFrames={87}>
      <Legendas captions={falas} />
    </Sequence>
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
