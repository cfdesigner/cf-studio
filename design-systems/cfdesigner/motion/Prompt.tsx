import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export type PromptProps = {
  /** Linha de cima do título. */
  linha1: string;
  /** Palavra em pincel, sem ponto final. */
  destaque: string;
  /** O que é digitado: duas linhas, até uns 30 caracteres cada. */
  texto: [string, string];
  /** A imagem que aparece como resultado (paisagem). */
  imagem: string;
  versao?: "preto" | "creme";
};

/** Texto digitado na caixa e a imagem aparecendo, 4 s (120 quadros), fundo grade. Aprovada pelo dono em 05/12/2026. Base 1080x1920. */
export const Prompt: React.FC<PromptProps> = ({ linha1, destaque, texto, imagem, versao = "preto" }) => {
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

  // digitação, botão, barra e resultado
  const total = texto.join("").length;
  const letras = Math.round(interpolate(fr, [14, 46], [0, total], clamp));
  const aperta = Math.sin(Math.PI * interpolate(fr, [48, 56], [0, 1], clamp));
  const barra = interpolate(fr, [52, 66], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const revela = interpolate(fr, [64, 80], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const cursor = fr < 50 && (fr < 46 || fr % 8 < 4);
  const caixa = creme ? "#ffffff" : "#17191c";
  const borda = `2px solid ${creme ? "rgba(217,164,65,0.35)" : "rgba(217,164,65,0.45)"}`;
  const sombra = creme ? "0 18px 40px rgba(60,40,0,0.12)" : "0 18px 40px rgba(0,0,0,0.45)";
  return (
    <AbsoluteFill style={{ background: creme ? "#f4efe4" : c.void }}>
      {creme ? <FundoCF variante="grade" fundo={false} intensidade={1.5} cor={c.amber} /> : <FundoCF variante="grade" intensidade={1.5} />}
      <AbsoluteFill style={{ opacity: interpolate(volta, [0.45, 1], [1, 0], clamp), transformOrigin: "540px 960px", transform: `scale(${escala})` }}>
        <div style={{ position: "absolute", width: 1080, top: 250, textAlign: "center", fontFamily: fontFamilies.heading, fontWeight: 800, fontSize: 116, lineHeight: 1, letterSpacing: "-0.025em", color: tinta, opacity: sobe(1), transform: `translateY(${(1 - sobe(1)) * 100}px) ${wig(0)}` }}>{linha1}</div>
        <div style={{ position: "absolute", width: 1080, top: creme ? 336 : 342, display: "flex", justifyContent: "center", lineHeight: 1, whiteSpace: "nowrap", transform: wig(1) }}>
          <span style={{ position: "relative", fontFamily: creme ? fontFamilies.scriptRedonda : fontFamilies.script, fontSize: Math.min(creme ? 250 : 240, Math.round((creme ? 1500 : 1440) / destaque.length)), color: creme ? c.void : c.amber, transform: "rotate(-4deg)", padding: "0 28px" }}>
            {creme ? <span style={{ position: "absolute", left: 0, top: "24%", bottom: "4%", width: `calc((100% + 14px) * ${traco})`, background: c.amber, borderRadius: 20 }} /> : null}
            {destaque.split("").map((l, i) => {
              const q = interpolate(fr, [D + i * 0.02 * fps, D + i * 0.02 * fps + 0.12 * fps], [0, 1], clamp);
              return <span key={i} style={{ position: "relative", top: (1 - q) * (1 - q) * 40, opacity: q, whiteSpace: "pre" }}>{l}</span>;
            })}
            {creme ? null : <span style={{ position: "absolute", left: 28, bottom: -4, height: 9, borderRadius: 5, background: c.amber, width: `calc(${100 * traco}% - 56px)` }} />}
          </span>
        </div>

        {/* caixa de texto */}
        <div style={{ position: "absolute", left: 90, width: 900, top: 650, height: 280, opacity: some(10), transform: `scale(${0.85 + 0.15 * mola(10)}) ${wig(2)}` }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 34, boxSizing: "border-box", background: caixa, border: borda, boxShadow: sombra, padding: "40px 46px", fontFamily: fontFamilies.heading, fontWeight: 600, fontSize: 48, lineHeight: 1.25, color: tinta, whiteSpace: "nowrap" }}>
            {texto.map((linha, i) => {
              const antes = texto.slice(0, i).join("").length;
              const n = Math.max(0, Math.min(linha.length, letras - antes));
              const aqui = letras >= antes && (letras < antes + linha.length || i === texto.length - 1);
              return (
                <div key={i} style={{ height: "1.25em" }}>
                  {linha.slice(0, n)}
                  {aqui && cursor ? <span style={{ display: "inline-block", width: 5, height: "0.95em", marginLeft: 4, verticalAlign: "-0.12em", background: c.amber }} /> : null}
                </div>
              );
            })}
          </div>
          <div style={{ position: "absolute", right: 32, bottom: 28, width: 96, height: 96, borderRadius: 48, background: c.amber, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${1 + 0.25 * aperta})` }}>
            <svg width={52} height={52} viewBox="0 0 52 52" fill="none" stroke={c.void} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"><path d="M26 42V11M13 23L26 10L39 23" /></svg>
          </div>
          <div style={{ position: "absolute", left: 46, bottom: 70, width: 660 * barra, height: 10, borderRadius: 5, background: c.amber, opacity: barra > 0 ? 1 - revela : 0 }} />
        </div>

        {/* resultado */}
        <div style={{ position: "absolute", left: 90, width: 900, top: 990, height: 640, opacity: some(62), transform: `scale(${0.8 + 0.2 * mola(62)}) ${wig(3)}` }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 34, overflow: "hidden", border: `5px solid ${c.amber}`, boxShadow: sombra, background: c.void }}>
            <Img src={imagem} style={{ width: "100%", height: "100%", objectFit: "cover", filter: `blur(${36 * (1 - revela)}px) brightness(${0.7 + 0.45 * revela})`, transform: `scale(${1.18 - 0.1 * revela - 0.04 * interpolate(fr, [80, 102], [0, 1], clamp)})` }} />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
