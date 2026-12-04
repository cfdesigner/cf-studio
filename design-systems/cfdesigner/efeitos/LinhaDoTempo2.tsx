import React from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const LARG = 520; // largura de cada bloco
const PASSO = 532;
const COR = ["#d9a441", "#c98b3a", "#e2b45a"];

export type LinhaDoTempo2Props = {
  /** Pasta em public/ com o recorte 001.png, 002.png... no MESMO fps da composição. */
  pessoa: string;
  quadros: number;
  /** Quadro da composição em que o recorte começa (alguns quadros antes de `entra`). */
  recorteDe: number;
  /** Miniaturas do take em public/ (01.jpg, 02.jpg...). */
  miniaturas: string;
  totalMiniaturas: number;
  /** Volume (0 a 1) da voz, 50 valores por segundo. */
  onda: number[];
  /** Três blocos de texto, um por palavra. */
  blocos: string[];
  /** Quadros-chave e posição da agulha (px): o bloco i começa a passar em i * 532. */
  passagem: { quadros: number[]; posicoes: number[] };
  entra: number;
  sai: number;
};

/** Linha do tempo de edição que desce por cima e passa ATRÁS da cabeça. Aprovada pelo dono em 04/12/2026. Base 1080x1920. */
export const LinhaDoTempo2: React.FC<LinhaDoTempo2Props> = ({ pessoa, quadros, recorteDe, miniaturas, totalMiniaturas, onda, blocos, passagem, entra, sai }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const saida = Math.round(0.2 * fps);
  const fora = fr - sai;
  const n = String(Math.min(Math.max(fr - recorteDe + 1, 1), quadros)).padStart(3, "0");
  const recorte = fr >= recorteDe ? <Img src={staticFile(`${pessoa}/${n}.png`)} style={{ position: "absolute", width: 1080, height: 1920 }} /> : null;
  if (fr < entra || fora >= saida) return recorte;
  const mola = spring({ frame: fr - entra, fps, config: { damping: 12, stiffness: 150, mass: 0.8 } });
  const pos = interpolate(fr, passagem.quadros, passagem.posicoes, { ...clamp, easing: Easing.inOut(Easing.cubic) });
  // x na tela de um ponto da linha do tempo: a agulha fica parada no centro e o conteúdo passa
  const x = (p: number) => 540 + p - pos;
  const sobe = fora < 0 ? (mola - 1) * 560 : interpolate(fora, [0, saida / 2, saida], [0, 24, -560], clamp);
  const faixa = (top: number, alt: number) => (
    <div style={{ position: "absolute", left: 0, width: 1080, top, height: alt, background: "rgba(238,242,245,.05)" }} />
  );
  return (
    <>
    <div style={{ position: "absolute", width: 1080, height: 660, transform: `translateY(${sobe}px)` }}>
      <div style={{ position: "absolute", left: 0, width: 1080, top: -80, height: 720, background: "rgba(11,12,14,.92)", borderBottom: "3px solid rgba(217,164,65,.55)", boxShadow: "0 30px 60px rgba(0,0,0,.45)" }} />
      {/* régua */}
      {Array.from({ length: 60 }, (_, i) => (i - 10) * 66).map((p) => (
        <div key={p} style={{ position: "absolute", left: x(p), top: p % 330 === 0 ? 112 : 126, width: 2, height: p % 330 === 0 ? 30 : 16, background: "rgba(238,242,245,.35)" }} />
      ))}
      {faixa(156, 150)}
      {faixa(320, 150)}
      {faixa(484, 130)}
      {/* faixa de vídeo: miniaturas reais do take */}
      {Array.from({ length: 24 }, (_, i) => (
        <Img key={i} src={staticFile(`${miniaturas}/${String((i % totalMiniaturas) + 1).padStart(2, "0")}.jpg`)} style={{ position: "absolute", left: x(-540 + i * 118), top: 326, width: 115, height: 138, objectFit: "cover", borderRadius: 6, opacity: 0.92 }} />
      ))}
      {/* faixa de áudio: forma de onda real da voz */}
      {onda.slice(130).map((v, i) => (
        <div key={i} style={{ position: "absolute", left: x(-540 + i * 12), top: 549 - Math.max(3, v * 56), width: 7, height: 2 * Math.max(3, v * 56), borderRadius: 4, background: x(-540 + i * 12) < 540 ? c.amber : "rgba(238,242,245,.4)" }} />
      ))}
      {/* agulha */}
      <div style={{ position: "absolute", left: 537, top: 112, width: 6, height: 520, background: "#fff", boxShadow: "0 0 14px rgba(11,12,14,.8)" }} />
      <div style={{ position: "absolute", left: 520, top: 96, width: 0, height: 0, borderLeft: "20px solid transparent", borderRight: "20px solid transparent", borderTop: "30px solid #fff" }} />
      {/* faixa de texto: um bloco por palavra */}
      {blocos.map((texto, i) => {
        const centro = x(i * PASSO);
        const aceso = pos >= i * PASSO - LARG / 2;
        return (
          <div key={texto} style={{ position: "absolute", left: centro - LARG / 2, top: 162, width: LARG, height: 138, boxSizing: "border-box", borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center", background: aceso ? COR[i] : "#1b1d21", border: `3px solid ${aceso ? "#fff3d6" : "rgba(217,164,65,.5)"}`, fontFamily: fontFamilies.display, fontSize: 92, lineHeight: 1, textTransform: "uppercase", color: aceso ? c.void : "rgba(238,242,245,.55)" }}>
            {texto}
          </div>
        );
      })}
    </div>
    {recorte}
    </>
  );
};
