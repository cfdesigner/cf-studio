import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, random, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";
import kraft from "../assets/imagery/papel-kraft.jpg";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// borda de papel rasgado
const rasgo = (seed: string, w: number, h: number) => {
  const p: string[] = [];
  const j = (k: string) => random(seed + k) * 11;
  const n = 18;
  for (let i = 0; i <= n; i++) p.push(`${(i / n) * w}px ${j("t" + i)}px`);
  for (let i = 1; i <= n; i++) p.push(`${w - j("r" + i)}px ${(i / n) * h}px`);
  for (let i = n - 1; i >= 0; i--) p.push(`${(i / n) * w}px ${h - j("b" + i)}px`);
  for (let i = n - 1; i >= 1; i--) p.push(`${j("l" + i)}px ${(i / n) * h}px`);
  return `polygon(${p.join(",")})`;
};

// lugar de cada peça: grande, pequena em pé, média deitada e pequena da frente
const LUGARES = [
  { x: 70, y: 680, w: 800, h: 500, rot: -4, em: 12, fundura: 0.6, fita: true },
  { x: 745, y: 645, w: 270, h: 340, rot: 8, em: 18, fundura: 1.3, fita: true },
  { x: 330, y: 1100, w: 690, h: 440, rot: 5, em: 24, fundura: 1, fita: true },
  { x: 55, y: 1255, w: 390, h: 340, rot: -9, em: 30, fundura: 1.8, fita: false },
];

export type FotoColagem = {
  src: string;
  /** Recorta um pedaço da foto: x, y e largura em pixels da original. */
  zona?: [number, number, number];
  /** Tamanho da original, só usado com zona (padrão 1344 x 768). */
  tamanho?: [number, number];
};

export type ColagemProps = {
  /** Linha de cima do título. */
  linha1: string;
  /** Palavra em pincel, sem ponto final. */
  destaque: string;
  /** Quatro fotos ou recortes, na ordem em que caem no papel. */
  fotos: [FotoColagem, FotoColagem, FotoColagem, FotoColagem];
  /** Texto curto da etiqueta de papel. */
  etiqueta: string;
  versao?: "preto" | "creme";
};

/** Fotos rasgadas sobre papel, com profundidade, 4 s (120 quadros), fundo timeline. Aprovada pelo dono em 05/12/2026. Base 1080x1920. */
export const Colagem: React.FC<ColagemProps> = ({ linha1, destaque, fotos, etiqueta, versao = "preto" }) => {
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
  const escala = (1 + 0.03 * (fr / 120)) * (1 + 0.05 * cresce) * (1 - 0.85 * volta);
  const papel = creme ? "#fffdf8" : "#e9e2d3";
  return (
    <AbsoluteFill style={{ background: creme ? "#f4efe4" : c.void }}>
      <Img src={kraft} style={{ position: "absolute", width: 1080, height: 1920, opacity: creme ? 0.28 : 0.2, filter: creme ? "grayscale(0.35) brightness(1.35)" : "grayscale(1) contrast(1.5)" }} />
      {creme ? <FundoCF variante="timeline" fundo={false} intensidade={1.5} cor={c.amber} /> : <FundoCF variante="timeline" fundo={false} intensidade={1.5} />}
      <AbsoluteFill style={{ opacity: interpolate(volta, [0.45, 1], [1, 0], clamp), transformOrigin: "540px 960px", transform: `scale(${escala})` }}>
        <div style={{ position: "absolute", width: 1080, top: 250, textAlign: "center", fontFamily: fontFamilies.heading, fontWeight: 800, fontSize: 116, lineHeight: 1, letterSpacing: "-0.025em", color: tinta, opacity: sobe(1), transform: `translateY(${(1 - sobe(1)) * 100}px) ${wig(0)}` }}>{linha1}</div>
        <div style={{ position: "absolute", width: 1080, top: 346, display: "flex", justifyContent: "center", lineHeight: 1, whiteSpace: "nowrap", transform: wig(1), zIndex: 2 }}>
          <span style={{ position: "relative", fontFamily: creme ? fontFamilies.scriptRedonda : fontFamilies.script, fontSize: Math.min(226, Math.round(1580 / destaque.length)), color: creme ? c.void : c.amber, transform: "rotate(-4deg)", padding: "0 28px" }}>
            {creme ? <span style={{ position: "absolute", left: 0, top: "24%", bottom: "4%", width: `calc((100% + 14px) * ${traco})`, background: c.amber, borderRadius: 20 }} /> : null}
            {destaque.split("").map((l, i) => {
              const q = interpolate(fr, [D + i * 0.02 * fps, D + i * 0.02 * fps + 0.12 * fps], [0, 1], clamp);
              return <span key={i} style={{ position: "relative", top: (1 - q) * (1 - q) * 40, opacity: q, whiteSpace: "pre" }}>{l}</span>;
            })}
            {creme ? null : <span style={{ position: "absolute", left: 28, bottom: -4, height: 9, borderRadius: 5, background: c.amber, width: `calc(${100 * traco}% - 56px)` }} />}
          </span>
        </div>

        {LUGARES.map((p, i) => {
          const foto = fotos[i];
          const m = mola(p.em);
          const deriva = interpolate(fr, [p.em, 110], [0, 1], clamp) * p.fundura * 22;
          const iw = p.w - 36;
          const ih = p.h - 36;
          const zona = foto.zona;
          const [ow, oh] = foto.tamanho ?? [1344, 768];
          const k = zona ? iw / zona[2] : 1;
          return (
            <div key={i} style={{ position: "absolute", left: p.x, top: p.y - deriva, width: p.w, height: p.h, opacity: some(p.em), transform: `${wig(i + 2)} rotate(${p.rot + (1 - m) * (p.rot > 0 ? 12 : -12)}deg) scale(${1.4 - 0.4 * m})` }}>
              <div style={{ position: "absolute", inset: 0, filter: `drop-shadow(0 ${12 + p.fundura * 12}px ${14 + p.fundura * 12}px rgba(${creme ? "60,40,0,0.3" : "0,0,0,0.7"}))` }}>
                <div style={{ position: "absolute", inset: 0, background: papel, clipPath: rasgo("peca" + i, p.w, p.h) }}>
                  <div style={{ position: "absolute", left: 18, top: 18, width: iw, height: ih, overflow: "hidden", background: c.void }}>
                    {zona ? <Img src={foto.src} style={{ position: "absolute", width: ow * k, height: oh * k, maxWidth: "none", left: -zona[0] * k, top: -zona[1] * k }} /> : <Img src={foto.src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                  </div>
                </div>
              </div>
              {p.fita ? <div style={{ position: "absolute", left: p.w / 2 - 80, top: -24, width: 160, height: 52, background: "rgba(217,164,65,0.82)", transform: `rotate(${i % 2 ? 5 : -4}deg) scaleX(${sobe(p.em + 5)})`, clipPath: rasgo("fita" + i, 160, 52) }} /> : null}
            </div>
          );
        })}

        {/* etiqueta */}
        <div style={{ position: "absolute", left: 470, top: 1565, opacity: some(36), transform: `${wig(7)} rotate(-3deg) scale(${0.65 + 0.35 * mola(36)})`, filter: "drop-shadow(0 14px 20px rgba(0,0,0,0.35))" }}>
          <div style={{ position: "relative", width: 480, height: 120, clipPath: rasgo("etiqueta", 480, 120) }}>
            <Img src={kraft} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover", filter: "brightness(1.2)" }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: fontFamilies.heading, fontWeight: 700, fontSize: 50, color: c.void }}>{etiqueta}</div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
