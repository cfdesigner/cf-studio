import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type FraseProps = {
  /** As duas linhas de cima, curtas (ex.: ["O segredo", "é estar"]). */
  linhas: [string, string];
  /** Palavra gigante, em caixa alta. */
  gigante: string;
  /** Palavra em pincel que fecha a frase, sem ponto final. */
  destaque: string;
  versao?: "preto" | "creme";
};

/** Frase em tipografia cinética, tela cheia, 4 s (120 quadros). Aprovada pelo dono em 05/12/2026. Base 1080x1920. */
export const Frase: React.FC<FraseProps> = ({ linhas, gigante, destaque, versao = "preto" }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const creme = versao === "creme";
  const tinta = creme ? c.void : "#fff";
  const mola = (em: number) => spring({ frame: fr - em, fps, config: { damping: 11, stiffness: 160, mass: 0.8 } });
  const some = (de: number) => interpolate(fr - de, [0, 4], [0, 1], clamp);
  // Saída rápida: todo o texto cresce com bounce e some para trás, diminuindo
  const cresce = interpolate(fr, [102, 110], [0, 1], { ...clamp, easing: Easing.out(Easing.back(3)) });
  const volta = interpolate(fr, [110, 118], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const escalaSaida = (1 + 0.08 * cresce) * (1 - 0.85 * volta);
  const opacidadeSaida = interpolate(volta, [0.45, 1], [1, 0], clamp);
  const t = (fr / fps) * Math.PI * 2;
  const wig = (n: number) => `translate(${4 * (0.7 * Math.sin(t * 0.3 + n) + 0.3 * Math.sin(t * 0.55 + n * 2))}px, ${4 * (0.7 * Math.sin(t * 0.37 + n * 3) + 0.3 * Math.sin(t * 0.5 + n))}px)`;
  const palavra = (txt: string, em: number) => (
    <span key={txt} style={{ display: "inline-block", opacity: some(em), transform: `scale(${0.65 + 0.35 * mola(em)})` }}>{txt}</span>
  );
  // Linhas de cima: sobem inteiras, de baixo para cima, sem bounce
  const sobe = (em: number, n: number): React.CSSProperties => {
    const p = interpolate(fr - em, [0, 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
    return { opacity: p, transform: `translateY(${(1 - p) * 110}px) ${wig(n)}` };
  };
  const D = 16;
  const traco = interpolate(fr, [D, D + destaque.length * 0.02 * fps + 0.12 * fps], [0, 1], clamp);
  const linha: React.CSSProperties = { position: "absolute", width: 1080, display: "flex", justifyContent: "center", gap: 34, lineHeight: 1, whiteSpace: "nowrap" };
  const quadrada: React.CSSProperties = { ...linha, fontFamily: fontFamilies.heading, fontWeight: 800, fontSize: 124, letterSpacing: "-0.025em", color: tinta };
  return (
    <AbsoluteFill style={{ background: creme ? "#f4efe4" : c.void }}>
      {creme ? <FundoCF variante="visor" fundo={false} intensidade={1.5} cor={c.amber} /> : <FundoCF variante="visor" intensidade={1.5} />}
      <AbsoluteFill style={{ opacity: opacidadeSaida, transformOrigin: "540px 900px", transform: `scale(${(1 + 0.05 * (fr / 120)) * escalaSaida})` }}>
        <div style={{ ...quadrada, top: 510, ...sobe(1, 0) }}>{linhas[0].split(" ").map((p, i) => <span key={i}>{p}</span>)}</div>
        <div style={{ ...quadrada, top: 650, ...sobe(5, 1) }}>{linhas[1].split(" ").map((p, i) => <span key={i}>{p}</span>)}</div>
        <div style={{ ...linha, top: 820, fontFamily: fontFamilies.display, fontSize: Math.min(370, Math.round(2220 / gigante.length)), color: c.amber, lineHeight: 0.88, transform: wig(2) }}>{palavra(gigante, 10)}</div>
        <div style={{ ...linha, top: 1150, transform: wig(3) }}>
          <span style={{ position: "relative", fontFamily: creme ? fontFamilies.scriptRedonda : fontFamilies.script, fontSize: Math.min(creme ? 210 : 196, Math.round((creme ? 2100 : 1960) / destaque.length)), color: creme ? c.void : c.amber, transform: "rotate(-4deg)", padding: "0 24px" }}>
            {creme ? <span style={{ position: "absolute", left: 0, top: "8%", bottom: "2%", width: `${100 * traco}%`, background: c.amber, borderRadius: 20 }} /> : null}
            {destaque.split("").map((l, i) => {
              const q = interpolate(fr, [D + i * 0.02 * fps, D + i * 0.02 * fps + 0.12 * fps], [0, 1], clamp);
              return <span key={i} style={{ position: "relative", top: (1 - q) * (1 - q) * 40, opacity: q }}>{l}</span>;
            })}
            {creme ? null : <span style={{ position: "absolute", left: 24, bottom: -6, height: 9, borderRadius: 5, background: c.amber, width: `calc(${100 * traco}% - 48px)` }} />}
          </span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
