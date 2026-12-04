import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Uma tela: centro (x, y) e largura na base 1080x1920, giro em Y e X, quadro de entrada e, opcional, a palavra (índice) que a acende. */
export type TelaSolta = { video: string; x: number; y: number; w: number; gy: number; gx: number; em: number; palavra?: number };

export type TelasFlutuandoProps = {
  /** Vídeo da pessoa, 9:16. O áudio é do chamador. */
  video: string;
  /** Pasta em public/ com o recorte 001.png, 002.png... no MESMO fps da composição. */
  pessoa: string;
  quadros: number;
  recorteDe: number;
  telas: TelaSolta[];
  /** Palavra grande no peito e o quadro em que entra. */
  palavras: { texto: string; em: number }[];
  /** Quadro em que o quarto escurece e em que tudo sai (sai = fim da última palavra). */
  entra: number;
  sai: number;
};

/** Telas com vídeos pairando em 3D atrás da pessoa. Aprovado pelo dono em 04/12/2026. Base 1080x1920. */
export const TelasFlutuando: React.FC<TelasFlutuandoProps> = ({ video, pessoa, quadros, recorteDe, telas, palavras, entra, sai }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fora = fr - sai;
  const n = String(Math.min(Math.max(fr - recorteDe + 1, 1), quadros)).padStart(3, "0");
  const escuro = interpolate(fr, [entra, entra + 8], [0, 1], clamp) * interpolate(fora, [0, 7], [1, 0], clamp);
  const atual = palavras.filter((p) => fr >= p.em).length - 1;
  const t = (fr / fps) * Math.PI * 2;
  const mola = (em: number) => spring({ frame: fr - em, fps, config: { damping: 12, stiffness: 150, mass: 0.8 } });
  return (
    <AbsoluteFill>
      <OffthreadVideo muted src={video} />
      <AbsoluteFill style={{ background: "rgba(11,12,14,.66)", opacity: escuro }} />
      {telas.map((tela, i) => {
        if (fr < tela.em || fora >= 6) return null;
        const m = mola(tela.em);
        const acesa = tela.palavra !== undefined && tela.palavra === atual;
        const h = tela.w * 1.45;
        const escala = fora < 0 ? 0.35 + 0.65 * m : interpolate(fora, [0, 3, 6], [1, 1.07, 0.5], clamp);
        return (
          <div key={i} style={{ position: "absolute", left: tela.x - tela.w / 2, top: tela.y - h / 2, width: tela.w, height: h, borderRadius: 24, overflow: "hidden", border: `3px solid ${acesa ? c.amber : "rgba(238,242,245,.35)"}`, boxShadow: acesa ? "0 0 70px rgba(217,164,65,.55)" : "0 30px 60px rgba(0,0,0,.6)", opacity: interpolate(fr - tela.em, [0, 4], [0, 1], clamp) * interpolate(fora, [3, 6], [1, 0], clamp), transform: `translateY(${9 * Math.sin(t * 0.28 + i * 1.7)}px) perspective(1200px) rotateY(${tela.gy}deg) rotateX(${tela.gx}deg) scale(${escala})` }}>
            <Sequence from={tela.em} layout="none">
              <OffthreadVideo muted src={tela.video} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </Sequence>
          </div>
        );
      })}
      {fr >= recorteDe && escuro > 0 ? <Img src={staticFile(`${pessoa}/${n}.png`)} style={{ position: "absolute", width: 1080, height: 1920 }} /> : null}
      {atual >= 0 && fora < 6 ? (
        <div style={{ position: "absolute", top: 1430, width: 1080, textAlign: "center", fontFamily: fontFamilies.display, fontSize: 168, lineHeight: 0.9, textTransform: "uppercase", color: c.ink, textShadow: "0 8px 40px rgba(11,12,14,.75)", transform: `translateY(${(1 - mola(palavras[atual].em)) * 110}px)`, opacity: interpolate(fr - palavras[atual].em, [0, 4], [0, 1], clamp) * interpolate(fora, [3, 6], [1, 0], clamp) }}>
          {palavras[atual].texto}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
