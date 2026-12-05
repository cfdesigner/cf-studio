import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export type RankingProps = {
  /** Linha de cima do título. */
  linha1: string;
  /** Palavra em pincel, sem ponto final. */
  destaque: string;
  /** De 3 a 5 itens, do 1º lugar em diante. */
  itens: { nome: string; extra: string }[];
  versao?: "preto" | "creme";
};

/** Lista ranqueada em cartões, revelada do último para o 1º, 4 s (120 quadros), fundo órbitas. Aprovado pelo dono em 05/12/2026. Base 1080x1920. */
export const Ranking: React.FC<RankingProps> = ({ linha1, destaque, itens, versao = "preto" }) => {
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

  const N = itens.length;
  const VAO = 30;
  const A = Math.min(224, (782 - (N - 1) * VAO) / N);
  const k = A / 224; // encolhe o conteúdo quando há 4 ou 5 itens
  const intervalo = Math.min(12, 24 / Math.max(1, N - 1));
  return (
    <AbsoluteFill style={{ background: creme ? "#f4efe4" : c.void }}>
      {creme ? <FundoCF variante="orbitas" fundo={false} intensidade={1.5} cor={c.amber} /> : <FundoCF variante="orbitas" intensidade={1.5} />}
      <AbsoluteFill style={{ opacity: interpolate(volta, [0.45, 1], [1, 0], clamp), transformOrigin: "540px 960px", transform: `scale(${escala})` }}>
        <div style={{ position: "absolute", width: 1080, top: 300, textAlign: "center", fontFamily: fontFamilies.heading, fontWeight: 800, fontSize: 116, lineHeight: 1, letterSpacing: "-0.025em", color: tinta, opacity: sobe(1), transform: `translateY(${(1 - sobe(1)) * 100}px) ${wig(0)}` }}>{linha1}</div>
        <div style={{ position: "absolute", width: 1080, top: creme ? 378 : 372, display: "flex", justifyContent: "center", lineHeight: 1, whiteSpace: "nowrap", transform: wig(1) }}>
          <span style={{ position: "relative", fontFamily: creme ? fontFamilies.scriptRedonda : fontFamilies.script, fontSize: Math.min(creme ? 256 : 246, Math.round((creme ? 1536 : 1476) / destaque.length)), color: creme ? c.void : c.amber, transform: "rotate(-4deg)", padding: "0 28px" }}>
            {creme ? <span style={{ position: "absolute", left: 0, top: "24%", bottom: "4%", width: `calc((100% + 14px) * ${traco})`, background: c.amber, borderRadius: 20 }} /> : null}
            {destaque.split("").map((l, i) => {
              const q = interpolate(fr, [D + i * 0.02 * fps, D + i * 0.02 * fps + 0.12 * fps], [0, 1], clamp);
              return <span key={i} style={{ position: "relative", top: (1 - q) * (1 - q) * 40, opacity: q }}>{l}</span>;
            })}
            {creme ? null : <span style={{ position: "absolute", left: 28, bottom: -4, height: 9, borderRadius: 5, background: c.amber, width: `calc(${100 * traco}% - 56px)` }} />}
          </span>
        </div>

        {itens.map((item, i) => {
          // revela de trás para a frente: o 1º lugar entra por último
          const em = 14 + (N - 1 - i) * intervalo + (i === 0 ? 4 : 0);
          const m = mola(em);
          const primeiro = i === 0;
          const letra = primeiro ? c.void : tinta;
          return (
            <div key={item.nome} style={{ position: "absolute", left: 110, width: 860, height: A, top: 790 + i * (A + VAO), opacity: some(em), transform: `translateY(${(1 - m) * 140}px) scale(${(0.85 + 0.15 * m) * (primeiro ? 1.04 : 1)}) ${wig(i + 2)}` }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: 30, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 40, paddingLeft: 56, background: primeiro ? c.amber : creme ? "#ffffff" : "#17191c", border: primeiro ? "none" : `2px solid ${creme ? "rgba(217,164,65,0.35)" : "rgba(217,164,65,0.45)"}`, boxShadow: creme ? "0 18px 40px rgba(60,40,0,0.12)" : "0 18px 40px rgba(0,0,0,0.45)" }}>
                <div style={{ width: 120, textAlign: "center", fontFamily: fontFamilies.display, fontSize: 200 * k, lineHeight: 0.88, paddingTop: 12 * k, color: primeiro ? c.void : c.amber }}>{i + 1}</div>
                <div style={{ fontFamily: fontFamilies.heading, color: letra, lineHeight: 1.1, whiteSpace: "nowrap" }}>
                  <div style={{ fontWeight: 800, fontSize: 82 * k, letterSpacing: "-0.02em" }}>{item.nome}</div>
                  <div style={{ fontWeight: primeiro ? 600 : 500, fontSize: 40 * k, opacity: 0.82 }}>{item.extra}</div>
                </div>
              </div>
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
