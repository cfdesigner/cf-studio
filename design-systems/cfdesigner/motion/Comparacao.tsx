import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export type ComparacaoProps = {
  /** Linha de cima do título. */
  linha1: string;
  /** Palavra em pincel, sem ponto final. */
  destaque: string;
  /** Os dois lados: primeiro o "antes", depois o destacado. Até 3 itens curtos em cada. */
  lados: [{ titulo: string; itens: string[] }, { titulo: string; itens: string[] }];
  versao?: "preto" | "creme";
};

/** A contra B em dois cartões, 4 s (120 quadros), fundo pontos. Aprovada pelo dono em 05/12/2026. Base 1080x1920. */
export const Comparacao: React.FC<ComparacaoProps> = ({ linha1, destaque, lados, versao = "preto" }) => {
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
  // quando o "agora" chega, o "antes" recua
  const recua = interpolate(fr, [36, 44], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });

  const A = 380;
  return (
    <AbsoluteFill style={{ background: creme ? "#f4efe4" : c.void }}>
      {creme ? <FundoCF variante="pontos" fundo={false} intensidade={1.5} cor={c.amber} /> : <FundoCF variante="pontos" intensidade={1.5} />}
      <AbsoluteFill style={{ opacity: interpolate(volta, [0.45, 1], [1, 0], clamp), transformOrigin: "540px 960px", transform: `scale(${escala})` }}>
        <div style={{ position: "absolute", width: 1080, top: 300, textAlign: "center", fontFamily: fontFamilies.heading, fontWeight: 800, fontSize: 116, lineHeight: 1, letterSpacing: "-0.025em", color: tinta, opacity: sobe(1), transform: `translateY(${(1 - sobe(1)) * 100}px) ${wig(0)}` }}>{linha1}</div>
        <div style={{ position: "absolute", width: 1080, top: creme ? 364 : 336, display: "flex", justifyContent: "center", lineHeight: 1, whiteSpace: "nowrap", transform: wig(1) }}>
          <span style={{ position: "relative", fontFamily: creme ? fontFamilies.scriptRedonda : fontFamilies.script, fontSize: Math.min(creme ? 276 : 266, Math.round((creme ? 1380 : 1330) / destaque.length)), color: creme ? c.void : c.amber, transform: "rotate(-4deg)", padding: "0 28px" }}>
            {creme ? <span style={{ position: "absolute", left: 0, top: "24%", bottom: "4%", width: `calc((100% + 14px) * ${traco})`, background: c.amber, borderRadius: 20 }} /> : null}
            {destaque.split("").map((l, i) => {
              const q = interpolate(fr, [D + i * 0.02 * fps, D + i * 0.02 * fps + 0.12 * fps], [0, 1], clamp);
              return <span key={i} style={{ position: "relative", top: (1 - q) * (1 - q) * 40, opacity: q }}>{l}</span>;
            })}
            {creme ? null : <span style={{ position: "absolute", left: 28, bottom: -4, height: 9, borderRadius: 5, background: c.amber, width: `calc(${100 * traco}% - 56px)` }} />}
          </span>
        </div>

        {lados.map((lado, i) => {
          const novo = i === 1;
          const em = novo ? 36 : 14;
          const m = mola(em);
          const cor = novo ? c.void : tinta;
          return (
            <div key={lado.titulo} style={{ position: "absolute", left: 110, width: 860, height: A, top: 760 + i * (A + 36), opacity: some(em), transform: `translateX(${(1 - m) * (novo ? 420 : -420)}px) scale(${novo ? 1.04 : 1 - 0.06 * recua}) ${wig(i + 2)}` }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: 32, boxSizing: "border-box", padding: "34px 56px", background: novo ? c.amber : creme ? "#ffffff" : "#17191c", border: novo ? "none" : `2px solid ${creme ? "rgba(10,12,14,0.12)" : "rgba(255,255,255,0.16)"}`, boxShadow: creme ? "0 18px 40px rgba(60,40,0,0.12)" : "0 18px 40px rgba(0,0,0,0.45)" }}>
                <div style={{ opacity: novo ? 1 : 1 - 0.45 * recua }}>
                <div style={{ fontFamily: fontFamilies.display, fontSize: 112, lineHeight: 0.88, letterSpacing: 3, color: cor }}>{lado.titulo}</div>
                {lado.itens.map((item, k) => {
                  const q = sobe(em + 4 + k * 3);
                  return (
                    <div key={item} style={{ display: "flex", alignItems: "center", gap: 24, marginTop: k ? 12 : 26, opacity: q, transform: `translateY(${(1 - q) * 30}px)` }}>
                      <svg width={44} height={44} viewBox="0 0 44 44" fill="none" stroke={cor} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
                        <path d={novo ? "M7 23 L17 33 L37 11" : "M11 11 L33 33 M33 11 L11 33"} />
                      </svg>
                      <span style={{ fontFamily: fontFamilies.heading, fontWeight: 700, fontSize: 52, lineHeight: 1.1, color: cor, whiteSpace: "nowrap" }}>{item}</span>
                    </div>
                  );
                })}
                </div>
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
