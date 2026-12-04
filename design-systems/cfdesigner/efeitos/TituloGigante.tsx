import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Uma palavra gigante: tamanho e topo em px na base 1080x1920; `entra` em quadros. */
export type PalavraGigante = { texto: string; entra: number; tamanho: number; topo: number };

export type TituloGiganteProps = {
  /** Vídeo da pessoa, 9:16. O áudio é do chamador. */
  video: string;
  /** Pasta em public/ com o recorte 001.png, 002.png... no MESMO fps da composição. */
  pessoa: string;
  quadros: number;
  /** Palavra em branco, ATRÁS da pessoa, acima da cabeça. */
  atras: PalavraGigante;
  /** Palavra em âmbar, NA FRENTE, só sobre o peito (abaixo do queixo). */
  frente: PalavraGigante;
  /** Quadro em que as duas começam a sair. */
  sai: number;
};

/** Cartaz em duas palavras enormes, sem escurecer o fundo. Aprovado pelo dono em 04/12/2026. */
export const TituloGigante: React.FC<TituloGiganteProps> = ({ video, pessoa, quadros, atras, frente, sai }) => {
  const fr = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const saida = Math.round(0.2 * fps);
  const fora = fr - sai;
  const palavra = (p: PalavraGigante, cor: string) => {
    if (fr < p.entra || fora >= saida) return null;
    const mola = spring({ frame: fr - p.entra, fps, config: { damping: 12, stiffness: 170, mass: 0.8 } });
    return (
      <div
        style={{
          position: "absolute", top: p.topo, width: 1080, textAlign: "center", whiteSpace: "nowrap",
          fontFamily: fontFamilies.display, fontSize: p.tamanho, lineHeight: 0.8, color: cor,
          textShadow: "0 10px 60px rgba(11,12,14,.45)",
          opacity: interpolate(fr - p.entra, [0, 4], [0, 1], clamp) * interpolate(fora, [saida / 2, saida], [1, 0], clamp),
          transform: `translateY(${(1 - mola) * 300}px) scale(${interpolate(fora, [0, saida / 2, saida], [1, 1.07, 0.65], clamp)})`,
        }}
      >
        {p.texto}
      </div>
    );
  };
  const n = String(Math.min(fr + 1, quadros)).padStart(3, "0");
  const base: React.CSSProperties = { width: 1080, height: 1920, transform: `scale(${width / 1080})`, transformOrigin: "0 0" };
  return (
    <AbsoluteFill>
      <OffthreadVideo muted src={video} />
      <AbsoluteFill style={base}>
        {palavra(atras, colors.cinema.ink)}
        <Img src={staticFile(`${pessoa}/${n}.png`)} style={{ position: "absolute", width: 1080, height: 1920 }} />
        {palavra(frente, colors.cinema.amber)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
