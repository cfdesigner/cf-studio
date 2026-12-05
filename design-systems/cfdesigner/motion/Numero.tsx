import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type NumeroProps = {
  /** Valor final do contador (inteiro). */
  valor: number;
  /** Palavra em pincel logo abaixo do anel, sem ponto final. */
  destaque: string;
  /** Linha de apoio curta, embaixo. */
  complemento: string;
  versao?: "preto" | "creme";
};

/** Número que conta dentro de um anel de marcas, 4 s (120 quadros). Aprovado pelo dono em 05/12/2026. Base 1080x1920. */
export const Numero: React.FC<NumeroProps> = ({ valor, destaque, complemento, versao = "preto" }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const creme = versao === "creme";
  const tinta = creme ? c.void : "#fff";
  const mola = (em: number) => spring({ frame: fr - em, fps, config: { damping: 11, stiffness: 160, mass: 0.8 } });
  const some = (de: number) => interpolate(fr - de, [0, 4], [0, 1], clamp);
  const t = (fr / fps) * Math.PI * 2;
  const wig = (n: number) => `translate(${4 * (0.7 * Math.sin(t * 0.3 + n) + 0.3 * Math.sin(t * 0.55 + n * 2))}px, ${4 * (0.7 * Math.sin(t * 0.37 + n * 3) + 0.3 * Math.sin(t * 0.5 + n))}px)`;
  const conta = interpolate(fr, [4, 28], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  // o número dá um segundo bounce quando chega no valor final
  const chegou = fr < 28 ? 0 : Math.sin(Math.PI * interpolate(fr, [28, 38], [0, 1], clamp));
  const D = 30;
  const traco = interpolate(fr, [D, D + destaque.length * 0.02 * fps + 0.12 * fps], [0, 1], clamp);
  const sobe = interpolate(fr - 36, [0, 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const cresce = interpolate(fr, [102, 110], [0, 1], { ...clamp, easing: Easing.out(Easing.back(3)) });
  const volta = interpolate(fr, [110, 118], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const escala = (1 + 0.04 * (fr / 120)) * (1 + 0.08 * cresce) * (1 - 0.85 * volta);
  const centro: React.CSSProperties = { position: "absolute", width: 1080, display: "flex", justifyContent: "center", lineHeight: 1, whiteSpace: "nowrap" };
  return (
    <AbsoluteFill style={{ background: creme ? "#f4efe4" : c.void }}>
      {creme ? <FundoCF variante="visor" fundo={false} intensidade={1.5} cor={c.amber} /> : <FundoCF variante="visor" intensidade={1.5} />}
      <AbsoluteFill style={{ opacity: interpolate(volta, [0.45, 1], [1, 0], clamp), transformOrigin: "540px 900px", transform: `scale(${escala})` }}>
        {/* anel de marcas, como o disco de uma lente, acendendo junto com a contagem */}
        <svg width={1080} height={1920} style={{ position: "absolute", opacity: some(2), transform: wig(2) }}>
          {Array.from({ length: 60 }, (_, i) => {
            const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
            const aceso = i < Math.round(conta * 60);
            const r1 = i % 5 === 0 ? 378 : 398;
            return <line key={i} x1={540 + r1 * Math.cos(a)} y1={780 + r1 * Math.sin(a)} x2={540 + 428 * Math.cos(a)} y2={780 + 428 * Math.sin(a)} stroke={c.amber} strokeWidth={7} strokeLinecap="round" strokeOpacity={aceso ? 1 : 0.2} />;
          })}
        </svg>
        <div style={{ ...centro, top: 780 - 230, height: 460, alignItems: "center", fontFamily: fontFamilies.display, fontSize: Math.min(500, Math.round(1500 / String(valor).length)), color: c.amber, fontVariantNumeric: "tabular-nums", opacity: some(4), transform: `${wig(0)} scale(${0.65 + 0.35 * mola(4) + 0.1 * chegou})` }}>
          <span style={{ position: "relative", top: 20 }}>{Math.round(conta * valor)}</span>
        </div>
        <div style={{ ...centro, top: 1252, transform: wig(3) }}>
          <span style={{ position: "relative", fontFamily: creme ? fontFamilies.scriptRedonda : fontFamilies.script, fontSize: Math.min(creme ? 230 : 220, Math.round((creme ? 2100 : 1960) / destaque.length)), color: creme ? c.void : c.amber, transform: "rotate(-4deg)", padding: "0 28px" }}>
            {creme ? <span style={{ position: "absolute", left: 0, top: "8%", bottom: "2%", width: `${100 * traco}%`, background: c.amber, borderRadius: 20 }} /> : null}
            {destaque.split("").map((l, i) => {
              const q = interpolate(fr, [D + i * 0.02 * fps, D + i * 0.02 * fps + 0.12 * fps], [0, 1], clamp);
              return <span key={i} style={{ position: "relative", top: (1 - q) * (1 - q) * 40, opacity: q }}>{l}</span>;
            })}
            {creme ? null : <span style={{ position: "absolute", left: 28, bottom: -4, height: 9, borderRadius: 5, background: c.amber, width: `calc(${100 * traco}% - 56px)` }} />}
          </span>
        </div>
        <div style={{ ...centro, top: 1512, fontFamily: fontFamilies.heading, fontWeight: 700, fontSize: 62, letterSpacing: "-0.01em", color: tinta, opacity: sobe, transform: `translateY(${(1 - sobe) * 80}px) ${wig(1)}` }}>{complemento}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
