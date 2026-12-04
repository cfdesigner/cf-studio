import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type LinhaDoTempo1Props = {
  /** Três passos; `em` = quadro em que acende (pouco antes da palavra). Textos curtos (até ~12 letras). */
  passos: { texto: string; em: number }[];
  entra: number;
  /** Quadro em que o painel começa a sair. */
  sai: number;
  /** Topo do painel na base 1080x1920 (sempre abaixo do queixo). */
  topo?: number;
};

/** Três passos numa linha horizontal que avança e acende no ritmo da fala. Aprovada pelo dono em 04/12/2026. */
export const LinhaDoTempo1: React.FC<LinhaDoTempo1Props> = ({ passos, entra, sai, topo = 1330 }) => {
  const fr = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const saida = Math.round(0.2 * fps);
  const fora = fr - sai;
  const PASSOS = passos.slice(0, 3).map((p, i) => ({ ...p, x: [190, 506, 842][i] }));
  if (fr < entra || fora >= saida) return null;
  const mola = (de: number) => spring({ frame: fr - de, fps, config: { damping: 11, stiffness: 170, mass: 0.8 } });
  const p = (de: number, dur: number) => interpolate(fr, [de, de + dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const escala = fora < 0 ? 0.65 + 0.35 * mola(entra) : interpolate(fora, [0, saida / 2, saida], [1, 1.07, 0.65], clamp);
  const opacidade = interpolate(fr - entra, [0, 4], [0, 1], clamp) * interpolate(fora, [saida / 2, saida], [1, 0], clamp);
  // a linha âmbar avança até cada ponto um pouco antes da palavra
  const ponta = PASSOS[0].x + (PASSOS[1].x - PASSOS[0].x) * p(PASSOS[1].em - 10, 10) + (PASSOS[2].x - PASSOS[1].x) * p(PASSOS[2].em - 10, 10);
  return (
    <AbsoluteFill style={{ width: 1080, height: 1920, transform: `scale(${width / 1080})`, transformOrigin: "0 0" }}>
    <div style={{ position: "absolute", left: 30, top: topo, width: 1020, height: 250, opacity: opacidade, transform: `scale(${escala})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 34, background: "rgba(11,12,14,.78)", border: "2px solid rgba(217,164,65,.45)", boxShadow: "0 30px 60px -20px rgba(0,0,0,.7)" }} />
      <div style={{ position: "absolute", left: PASSOS[0].x - 30, width: PASSOS[2].x - PASSOS[0].x, top: 98, height: 4, background: "rgba(238,242,245,.22)" }} />
      <div style={{ position: "absolute", left: PASSOS[0].x - 30, width: ponta - PASSOS[0].x, top: 98, height: 4, background: c.amber }} />
      {PASSOS.map((passo, i) => {
        const aceso = fr >= passo.em;
        const m = aceso ? mola(passo.em) : 0;
        return (
          <div key={passo.texto} style={{ position: "absolute", left: passo.x - 30 - 170, width: 340, top: 0, textAlign: "center" }}>
            <div style={{ position: "absolute", top: 30, width: "100%", fontFamily: fontFamilies.heading, fontWeight: 600, fontSize: 26, letterSpacing: "0.2em", color: aceso ? c.amber : "rgba(238,242,245,.45)" }}>
              0{i + 1}
            </div>
            <div style={{ position: "absolute", left: 170 - 19, top: 81, width: 38, height: 38, boxSizing: "border-box", border: `4px solid ${aceso ? c.amber : "rgba(238,242,245,.55)"}`, background: aceso ? c.amber : "#0b0c0e", transform: `scale(${aceso ? 0.6 + 0.4 * m : 1}) rotate(45deg)`, borderRadius: 5 }} />
            <div style={{ position: "absolute", top: 148, width: "100%", fontFamily: fontFamilies.display, fontSize: 68, lineHeight: 1, textTransform: "uppercase", color: aceso ? c.ink : "rgba(238,242,245,.35)", transform: `translateY(${aceso ? (1 - m) * 28 : 0}px)` }}>
              {passo.texto}
            </div>
          </div>
        );
      })}
    </div>
    </AbsoluteFill>
  );
};
