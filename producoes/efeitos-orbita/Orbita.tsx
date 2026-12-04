import React from "react";
import { AbsoluteFill, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { Orbita as Efeito } from "../../design-systems/cfdesigner/efeitos";
import { Legendas } from "../../design-systems/cfdesigner/components/Legendas";
import type { Caption } from "../../tecnicas/legendas/texto";
import { TituloDiagonal } from "../../design-systems/cfdesigner/components/TituloDiagonal";

// Órbita 1 (um anel) e órbita 2 (`solta`). Composição 1080x1920, 30 fps, 8 s.
// Material em public/entrada/orbita/ (não versionado): base.mp4, voz.wav, pessoa/001.png... e os clipes dos personagens.
const f = (n: string) => staticFile(`entrada/orbita/${n}`);
export const ORBITA_FRAMES = 240;

const ANEL = ["ormuk", "zulmira", "pescador", "lobo", "faisca", "grumvald", "ana", "tiao"];
const SOLTA = ["pescador", "ana2", "lobo2", "faisca2", "ormuk", "zulmira", "lobo", "faisca", "grumvald", "ana", "tiao", "ormuk2", "zulmira2"];
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const falas: Caption[] = (
  [["Cada", 500, 700], ["personagem", 700, 1300], ["que", 1300, 1400], ["eu", 1400, 1550], ["crio", 1550, 1900]] as const
).map(([t, startMs, endMs]) => ({ text: ` ${t}`, startMs, endMs, timestampMs: null, confidence: null }));

const Titulo: React.FC = () => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = fr / fps;
  const titulo = 2.35;
  const p = (de: number, ate: number) => interpolate(t, [de, ate], [0, 1], clamp);
  const saiT = t - 7.2;
  const mola = spring({ frame: fr - titulo * fps, fps, config: { damping: 11, stiffness: 170, mass: 0.8 } });
  if (t < titulo || saiT >= 0.2) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 105 }}>
      <div
        style={{
          opacity: p(titulo, titulo + 0.13) * interpolate(saiT, [0.1, 0.2], [1, 0], clamp),
          transform: `scale(${saiT < 0 ? 0.65 + 0.35 * mola : interpolate(saiT, [0, 0.1, 0.2], [1, 1.07, 0.65], clamp)})`,
        }}
      >
        <TituloDiagonal
          linha1="começa"
          linha2="com uma"
          palavra="ideia"
          estiloLetra={(i) => {
            const q = p(titulo + 0.25 + i * 0.05, titulo + 0.4 + i * 0.05);
            return { position: "relative", top: (1 - q) * (1 - q) * 28, opacity: q };
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Orbita: React.FC<{ solta?: boolean }> = ({ solta = false }) => (
  <AbsoluteFill>
    <Efeito
      video={f("base.mp4")}
      pessoa="entrada/orbita/pessoa"
      quadros={240}
      solta={solta}
      clipes={(solta ? SOLTA : ANEL).map((n) => f(`${n}.mp4`))}
    >
      <Titulo />
    </Efeito>
    <Sequence durationInFrames={68}>
      <Legendas captions={falas} />
    </Sequence>
    <Audio src={f("voz.wav")} />
  </AbsoluteFill>
);
