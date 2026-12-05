import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export type PassosProps = {
  /** Linha de cima do título. */
  linha1: string;
  /** Palavra (ou duas curtas) em pincel, sem ponto final. */
  destaque: string;
  /** De 2 a 4 passos, na ordem. */
  passos: { nome: string; extra: string }[];
  versao?: "preto" | "creme";
};

/** Processo em etapas com a linha avançando, 4 s (120 quadros), fundo losangos. Aprovado pelo dono em 05/12/2026. Base 1080x1920. */
export const Passos: React.FC<PassosProps> = ({ linha1, destaque, passos, versao = "preto" }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const creme = versao === "creme";
  const tinta = creme ? c.void : "#fff";
  const mola = (em: number) => spring({ frame: fr - em, fps, config: { damping: 11, stiffness: 160, mass: 0.8 } });
  const some = (de: number) => interpolate(fr - de, [0, 4], [0, 1], clamp);
  const sobe = (de: number) => interpolate(fr - de, [0, 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const t = (fr / fps) * Math.PI * 2;
  const wig = (n: number) => `translate(${4 * (0.7 * Math.sin(t * 0.3 + n) + 0.3 * Math.sin(t * 0.55 + n * 2))}px, ${4 * (0.7 * Math.sin(t * 0.37 + n * 3) + 0.3 * Math.sin(t * 0.5 + n))}px)`;
  const D = 7;
  const traco = interpolate(fr, [D, D + destaque.length * 0.02 * fps + 0.12 * fps], [0, 1], clamp);
  const cresce = interpolate(fr, [102, 110], [0, 1], { ...clamp, easing: Easing.out(Easing.back(3)) });
  const volta = interpolate(fr, [110, 118], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const escala = (1 + 0.03 * (fr / 120)) * (1 + 0.06 * cresce) * (1 - 0.85 * volta);

  const X = 286; // centro dos losangos
  const Y0 = 830;
  const PASSO = Math.min(290, 580 / Math.max(1, passos.length - 1));
  const em = (i: number) => 16 + i * 14;
  const linha = passos.slice(1).reduce((s, _, i) => s + interpolate(fr, [em(i) + 6, em(i + 1)], [0, PASSO], { ...clamp, easing: Easing.inOut(Easing.cubic) }), 0);
  return (
    <AbsoluteFill style={{ background: creme ? "#f4efe4" : c.void }}>
      {creme ? <FundoCF variante="losangos" fundo={false} intensidade={1.5} cor={c.amber} /> : <FundoCF variante="losangos" intensidade={1.5} />}
      <AbsoluteFill style={{ opacity: interpolate(volta, [0.45, 1], [1, 0], clamp), transformOrigin: "540px 960px", transform: `scale(${escala})` }}>
        <div style={{ position: "absolute", width: 1080, top: 300, textAlign: "center", fontFamily: fontFamilies.heading, fontWeight: 800, fontSize: 116, lineHeight: 1, letterSpacing: "-0.025em", color: tinta, opacity: sobe(1), transform: `translateY(${(1 - sobe(1)) * 100}px) ${wig(0)}` }}>{linha1}</div>
        <div style={{ position: "absolute", width: 1080, top: creme ? 404 : 384, display: "flex", justifyContent: "center", lineHeight: 1, whiteSpace: "nowrap", transform: wig(1) }}>
          <span style={{ position: "relative", fontFamily: creme ? fontFamilies.scriptRedonda : fontFamilies.script, fontSize: Math.min(creme ? 236 : 226, Math.round((creme ? 1888 : 1808) / destaque.length)), color: creme ? c.void : c.amber, transform: "rotate(-4deg)", padding: "0 28px" }}>
            {creme ? <span style={{ position: "absolute", left: 0, top: "24%", bottom: "4%", width: `calc((100% + 14px) * ${traco})`, background: c.amber, borderRadius: 20 }} /> : null}
            {destaque.split("").map((l, i) => {
              const q = interpolate(fr, [D + i * 0.02 * fps, D + i * 0.02 * fps + 0.12 * fps], [0, 1], clamp);
              return <span key={i} style={{ position: "relative", top: (1 - q) * (1 - q) * 40, opacity: q, whiteSpace: "pre" }}>{l}</span>;
            })}
            {creme ? null : <span style={{ position: "absolute", left: 28, bottom: -4, height: 9, borderRadius: 5, background: c.amber, width: `calc(${100 * traco}% - 56px)` }} />}
          </span>
        </div>

        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          <line x1={X} x2={X} y1={Y0} y2={Y0 + PASSO * (passos.length - 1)} stroke={tinta} strokeOpacity={0.16 * some(12)} strokeWidth={6} />
          <line x1={X} x2={X} y1={Y0} y2={Y0 + linha} stroke={c.amber} strokeWidth={8} opacity={some(em(0))} />
        </svg>
        {passos.map((p, i) => {
          const y = Y0 + i * PASSO;
          return (
            <React.Fragment key={p.nome}>
              <div style={{ position: "absolute", left: X - 66, top: y - 66, width: 132, height: 132, opacity: some(em(i)), transform: `scale(${0.4 + 0.6 * mola(em(i))})` }}>
                <div style={{ position: "absolute", inset: 20, rotate: "45deg", background: c.amber, borderRadius: 8 }} />
                <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fontFamilies.display, fontSize: 70, lineHeight: 1, color: c.void, paddingTop: 4 }}>{i + 1}</div>
              </div>
              <div style={{ position: "absolute", left: X + 130, top: y - 66, color: tinta, fontFamily: fontFamilies.heading, lineHeight: 1.1, whiteSpace: "nowrap", opacity: sobe(em(i) + 2), transform: `translateY(${(1 - sobe(em(i) + 2)) * 60}px) ${wig(i + 2)}` }}>
                <div style={{ fontWeight: 800, fontSize: 92, letterSpacing: "-0.02em" }}>{p.nome}</div>
                <div style={{ fontWeight: 500, fontSize: 46, opacity: 0.8 }}>{p.extra}</div>
              </div>
            </React.Fragment>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
