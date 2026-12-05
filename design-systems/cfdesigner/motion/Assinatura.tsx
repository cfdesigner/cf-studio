import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";
import { logos } from "../components/Logo";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type AssinaturaProps = {
  /** Frase embaixo do logo, em duas linhas (padrão: a frase da marca). */
  frase?: [string, string];
  versao?: "preto" | "creme";
};

/** Revelação do logo, 3 s (90 quadros), fundo losangos. Aprovada pelo dono em 05/12/2026. Base 1080x1920. */
export const Assinatura: React.FC<AssinaturaProps> = ({ frase = ["I turn seconds into", "cinematic stories"], versao = "preto" }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const creme = versao === "creme";
  const mola = spring({ frame: fr - 6, fps, config: { damping: 11, stiffness: 160, mass: 0.8 } });
  const some = (de: number, d = 4) => interpolate(fr - de, [0, d], [0, 1], clamp);
  const t = (fr / fps) * Math.PI * 2;
  const wig = (n: number) => `translate(${4 * (0.7 * Math.sin(t * 0.3 + n) + 0.3 * Math.sin(t * 0.55 + n * 2))}px, ${4 * (0.7 * Math.sin(t * 0.37 + n * 3) + 0.3 * Math.sin(t * 0.5 + n))}px)`;
  const sobe = interpolate(fr - 15, [0, 7], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const brilho = interpolate(fr, [28, 48], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const cresce = interpolate(fr, [72, 80], [0, 1], { ...clamp, easing: Easing.out(Easing.back(3)) });
  const volta = interpolate(fr, [80, 88], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const escala = (1 + 0.04 * (fr / 90)) * (1 + 0.08 * cresce) * (1 - 0.85 * volta);

  // arquivo original do logo, mostrado em duas partes (símbolo em cima, nome embaixo)
  // regra da marca: branco sobre o preto, metálico sobre o claro
  const l = logos[creme ? "stacked-metal" : "stacked-white"];
  const H = creme ? 450 : 470;
  const W = H * l.ratio;
  const corte = creme ? 447 / 555 : 261 / 325;
  const caixa: React.CSSProperties = { position: "absolute", left: 540 - W / 2, top: 850 - H / 2, width: W, height: H };
  const img: React.CSSProperties = { width: W, height: H, display: "block" };
  return (
    <AbsoluteFill style={{ background: creme ? "#f4efe4" : c.void }}>
      {creme ? <FundoCF variante="losangos" fundo={false} intensidade={1.5} cor={c.amber} /> : <FundoCF variante="losangos" intensidade={1.5} />}
      <AbsoluteFill style={{ opacity: interpolate(volta, [0.45, 1], [1, 0], clamp), transformOrigin: "540px 900px", transform: `scale(${escala})` }}>
        <div style={{ position: "absolute", width: 1080, height: 1920, transform: wig(0) }}>
          <div style={{ ...caixa, clipPath: `inset(0 0 ${100 * (1 - corte)}% 0)`, opacity: some(6), transformOrigin: `${W / 2}px ${(H * corte) / 2}px`, transform: `scale(${0.65 + 0.35 * mola})` }}>
            <Img src={l.src} style={img} />
          </div>
          <div style={{ ...caixa, clipPath: `inset(${100 * corte}% 0 0 0)`, opacity: sobe, transform: `translateY(${(1 - sobe) * 80}px)` }}>
            <Img src={l.src} style={img} />
          </div>
          {/* reflexo de luz que passa só por dentro do logo */}
          {brilho > 0 && brilho < 1 ? (
            <div style={{ ...caixa, mixBlendMode: "screen", maskImage: `url(${l.src})`, maskSize: "100% 100%", background: `linear-gradient(110deg, transparent ${brilho * 140 - 30}%, rgba(255,255,255,0.85) ${brilho * 140 - 15}%, transparent ${brilho * 140}%)` }} />
          ) : null}
        </div>
        <div style={{ position: "absolute", top: 1136, width: 1080, textAlign: "center", fontFamily: fontFamilies.heading, fontWeight: 600, fontSize: 32, letterSpacing: "0.26em", paddingLeft: "0.26em", textTransform: "uppercase", lineHeight: 1.45, color: creme ? c.void : c.inkMuted, opacity: 0.8 * some(30, 18) }}>{frase.map((linha, i) => <div key={i}>{linha}</div>)}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
