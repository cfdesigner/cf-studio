import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";
import { TituloScript } from "../components/TituloScript";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type CapituloProps = {
  /** Número do capítulo, com dois dígitos (ex.: "01"). */
  numero: string;
  /** Linha de cima do título, curta. */
  linha1: string;
  /** Palavra em pincel, na linha de baixo. */
  palavra: string;
  /** Texto pequeno acima do número. */
  rotulo?: string;
  versao?: "preto" | "creme";
};

/** Cartão de capítulo em tela cheia, 4 s (120 quadros). Aprovado pelo dono em 05/12/2026. Base 1080x1920. */
export const Capitulo: React.FC<CapituloProps> = ({ numero, linha1, palavra, rotulo = "CAPÍTULO", versao = "preto" }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const creme = versao === "creme";
  const mola = (em: number, d = 11) => spring({ frame: fr - em, fps, config: { damping: d, stiffness: 160, mass: 0.8 } });
  const sai = interpolate(fr, [106, 120], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const some = (de: number) => interpolate(fr - de, [0, 4], [0, 1], clamp);
  const t = (fr / fps) * Math.PI * 2;
  const wig = (n: number) => `translate(${4 * (0.7 * Math.sin(t * 0.3 + n) + 0.3 * Math.sin(t * 0.55 + n * 2))}px, ${4 * (0.7 * Math.sin(t * 0.37 + n * 3) + 0.3 * Math.sin(t * 0.5 + n))}px)`;
  const desenha = interpolate(fr, [2, 30], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const sobe = (de: number) => {
    const q = interpolate(fr, [de, de + 0.15 * fps], [0, 1], clamp);
    return { position: "relative" as const, top: (1 - q) * (1 - q) * 40, opacity: q };
  };
  const baixo = 38;
  return (
    <AbsoluteFill style={{ background: creme ? "#f4efe4" : c.void }}>
      {creme ? <FundoCF variante="visor" fundo={false} intensidade={1.5} cor={c.amber} /> : <FundoCF variante="visor" intensidade={1.5} />}
      <AbsoluteFill style={{ opacity: 1 - sai, transform: `translateY(${-70 * sai}px) scale(${1 + 0.04 * (fr / 120)})` }}>
        {/* losango da marca se desenhando em volta do número */}
        <svg width={1080} height={1920} style={{ position: "absolute", transform: wig(2) }}>
          {[430, 474].map((r, i) => (
            <path key={r} d={`M540 ${750 - r}L${540 + r} 750L540 ${750 + r}L${540 - r} 750Z`} fill="none" stroke={c.amber} strokeWidth={i ? 2 : 5} strokeOpacity={i ? 0.45 : 1} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, desenha * (i ? 0.9 : 1.1))} />
          ))}
        </svg>
        <div style={{ position: "absolute", top: 560, width: 1080, textAlign: "center", transform: wig(0) }}>
          <div style={{ fontFamily: fontFamilies.heading, fontWeight: 700, fontSize: 40, letterSpacing: 18, paddingLeft: 18, color: creme ? c.void : c.ink, lineHeight: 1, opacity: some(8) }}>{rotulo}</div>
          <div style={{ fontFamily: fontFamilies.display, fontSize: 380, lineHeight: 0.88, marginTop: 14, color: c.amber, opacity: some(12), transform: `scale(${0.65 + 0.35 * mola(12)})` }}>{numero}</div>
        </div>
        <div style={{ position: "absolute", top: 1270, width: 1080, display: "flex", justifyContent: "center", textAlign: "center", transform: `${wig(1)} scale(${0.65 + 0.35 * mola(28)})`, opacity: some(28) }}>
          <TituloScript
            linha1={linha1}
            palavra={palavra}
            tamanho={136}
            fundo={creme ? "branco" : "preto"}
            fonte={creme ? "damion" : "kaushan"}
            estiloLetra={(i) => sobe(baixo + i * 0.03 * fps)}
            tracoProgresso={interpolate(fr, [baixo, baixo + palavra.length * 0.03 * fps + 0.15 * fps], [0, 1], clamp)}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
