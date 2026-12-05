import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export type GraficoProps = {
  /** Linha de cima do título. */
  linha1: string;
  /** Palavra em pincel que passa um pouco por cima da linha de cima, sem ponto final. */
  destaque: string;
  /** De 3 a 6 barras, na ordem; a última é a destacada. */
  dados: { rotulo: string; valor: number }[];
  /** Selo grande sobre a última barra (ex.: "5x"). */
  selo: string;
  /** Linha curta embaixo do gráfico. */
  complemento: string;
  versao?: "preto" | "creme";
};

/** Barras e linha que crescem, 4 s (120 quadros), fundo grade. Aprovado pelo dono em 05/12/2026. Base 1080x1920. */
export const Grafico: React.FC<GraficoProps> = ({ linha1, destaque, dados, selo, complemento, versao = "preto" }) => {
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
  const linha = interpolate(fr, [26, 42], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cresce = interpolate(fr, [102, 110], [0, 1], { ...clamp, easing: Easing.out(Easing.back(3)) });
  const volta = interpolate(fr, [110, 118], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const escala = (1 + 0.03 * (fr / 120)) * (1 + 0.06 * cresce) * (1 - 0.85 * volta);

  const BASE = 1450;
  const ALTURA = 480;
  const VAO = 52;
  const L = Math.min(124, (840 - (dados.length - 1) * VAO) / dados.length);
  const X0 = (1080 - (dados.length * L + (dados.length - 1) * VAO)) / 2;
  const max = Math.max(...dados.map((d) => d.valor));
  const pontos = dados.map((d, i) => ({ x: X0 + i * (L + VAO) + L / 2, y: BASE - (d.valor / max) * ALTURA - 54 }));
  const ultimo = pontos[pontos.length - 1];
  const centro: React.CSSProperties = { position: "absolute", width: 1080, display: "flex", justifyContent: "center", lineHeight: 1, whiteSpace: "nowrap" };
  return (
    <AbsoluteFill style={{ background: creme ? "#f4efe4" : c.void }}>
      {creme ? <FundoCF variante="grade" fundo={false} intensidade={1.5} cor={c.amber} /> : <FundoCF variante="grade" intensidade={1.5} />}
      <AbsoluteFill style={{ opacity: interpolate(volta, [0.45, 1], [1, 0], clamp), transformOrigin: "540px 960px", transform: `scale(${escala})` }}>
        <div style={{ ...centro, top: 320, fontFamily: fontFamilies.heading, fontWeight: 800, fontSize: 116, letterSpacing: "-0.025em", color: tinta, opacity: sobe(1), transform: `translateY(${(1 - sobe(1)) * 100}px) ${wig(0)}` }}>{linha1}</div>
        <div style={{ ...centro, top: creme ? 372 : 322, transform: wig(1) }}>
          <span style={{ position: "relative", fontFamily: creme ? fontFamilies.scriptRedonda : fontFamilies.script, fontSize: Math.min(creme ? 276 : 266, Math.round((creme ? 1932 : 1862) / destaque.length)), color: creme ? c.void : c.amber, transform: "rotate(-4deg)", padding: "0 28px" }}>
            {creme ? <span style={{ position: "absolute", left: 0, top: "34%", bottom: "4%", width: `calc((100% + 14px) * ${traco})`, background: c.amber, borderRadius: 20 }} /> : null}
            {destaque.split("").map((l, i) => {
              const q = interpolate(fr, [D + i * 0.02 * fps, D + i * 0.02 * fps + 0.12 * fps], [0, 1], clamp);
              return <span key={i} style={{ position: "relative", top: (1 - q) * (1 - q) * 40, opacity: q }}>{l}</span>;
            })}
            {creme ? null : <span style={{ position: "absolute", left: 28, bottom: -4, height: 9, borderRadius: 5, background: c.amber, width: `calc(${100 * traco}% - 56px)` }} />}
          </span>
        </div>

        {dados.map((d, i) => {
          const h = (d.valor / max) * ALTURA * Math.max(0, mola(12 + i * 3));
          const fim = i === dados.length - 1;
          return (
            <React.Fragment key={d.rotulo}>
              <div style={{ position: "absolute", left: X0 + i * (L + VAO), top: BASE - h, width: L, height: h, borderRadius: "18px 18px 0 0", background: c.amber, opacity: fim ? 1 : 0.28 + i * (0.3 / Math.max(1, dados.length - 2)) }} />
              <div style={{ position: "absolute", left: X0 + i * (L + VAO), top: BASE + 24, width: L, textAlign: "center", fontFamily: fontFamilies.heading, fontWeight: 700, fontSize: 36, letterSpacing: 4, color: tinta, opacity: (fim ? 1 : 0.6) * some(12 + i * 3) }}>{d.rotulo}</div>
            </React.Fragment>
          );
        })}

        <svg width={1080} height={1920} style={{ position: "absolute" }}>
          <line x1={X0 - 30} x2={1080 - X0 + 30} y1={BASE} y2={BASE} stroke={tinta} strokeOpacity={0.35 * some(10)} strokeWidth={3} />
          <path d={pontos.map((p, i) => `${i ? "L" : "M"}${p.x} ${p.y}`).join("")} fill="none" stroke={tinta} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - linha} opacity={linha > 0 ? 1 : 0} />
          {pontos.map((p, i) => (linha >= i / (pontos.length - 1) && linha > 0 ? <circle key={i} cx={p.x} cy={p.y} r={i === pontos.length - 1 ? 18 : 11} fill={i === pontos.length - 1 ? c.amber : tinta} stroke={tinta} strokeWidth={i === pontos.length - 1 ? 6 : 0} /> : null))}
        </svg>

        {/* destaque do último valor */}
        <div style={{ position: "absolute", left: ultimo.x - 130, width: 260, top: ultimo.y - 190, textAlign: "center", fontFamily: fontFamilies.display, fontSize: 170, lineHeight: 0.88, color: c.amber, opacity: some(40), transform: `scale(${0.65 + 0.35 * mola(40)}) ${wig(2)}` }}>{selo}</div>

        <div style={{ ...centro, top: 1572, fontFamily: fontFamilies.heading, fontWeight: 700, fontSize: 56, letterSpacing: "-0.01em", color: tinta, opacity: sobe(44), transform: `translateY(${(1 - sobe(44)) * 80}px) ${wig(3)}` }}>{complemento}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
