import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const grande: React.CSSProperties = { fontFamily: fontFamilies.display, textTransform: "uppercase", lineHeight: 0.86, whiteSpace: "nowrap" };
const escala = 0.7;
const topo = 300;

export type MolduraProps = {
  /** Vídeo da pessoa, 9:16. O áudio é do chamador. */
  video: string;
  /** Títulos acima da moldura: linha pequena em branco e palavra grande em dourado. */
  titulos: { de: number; ate: number; pequeno: string; grande: string }[];
  /** Uma palavra por vez abaixo da moldura, com marcador de progresso. */
  palavras: { texto: string; em: number }[];
  /** Quadro em que o vídeo recua para a moldura. */
  entra?: number;
  /** Quadro em que volta à tela cheia (fim da última palavra). */
  sai: number;
};

/** O vídeo recua para uma moldura sobre o fundo em grade da marca. Aprovado pelo dono em 04/12/2026. Base 1080x1920. */
export const Moldura: React.FC<MolduraProps> = ({ video, titulos, palavras, entra = 6, sai }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mola = (em: number, d = 11) => spring({ frame: fr - em, fps, config: { damping: d, stiffness: 160, mass: 0.8 } });
  const volta = interpolate(fr, [sai, sai + 8], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const p = fr < entra ? 0 : mola(entra, 13) * volta; // 0 = tela cheia, 1 = dentro da moldura
  const t = (fr / fps) * Math.PI * 2;
  const wx = 4 * (0.7 * Math.sin(t * 0.3) + 0.3 * Math.sin(t * 0.55)) * p;
  const wy = 4 * (0.7 * Math.sin(t * 0.37 + 1) + 0.3 * Math.sin(t * 0.5)) * p;
  const s = 1 - (1 - escala) * p;
  const titulo = titulos.find((x) => fr >= x.de && fr < x.ate);
  const i = palavras.filter((x) => fr >= x.em).length - 1;
  const fim = interpolate(fr, [sai, sai + 2], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: c.void }}>
      {/* um só fundo do design system do começo ao fim (pedido do dono) */}
      <FundoCF variante="grade" intensidade={1.8} />
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, overflow: "hidden", boxSizing: "border-box", transformOrigin: "50% 0", transform: `translate(${wx}px, ${topo * p + wy}px) scale(${s})`, borderRadius: 40 * p, border: `${6 * Math.min(p, 1)}px solid #fff`, boxShadow: "0 50px 90px -30px rgba(0,0,0,.75)" }}>
        <OffthreadVideo muted src={video} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      {/* título em cima, fora da moldura */}
      {titulo ? (
        <div style={{ position: "absolute", bottom: 1920 - topo + 28, width: 1080, textAlign: "center", opacity: interpolate(fr, [titulo.de, titulo.de + 4, titulo.ate - 3, titulo.ate], [0, 1, 1, 0], clamp), transform: `scale(${0.7 + 0.3 * mola(titulo.de)})` }}>
          <div style={{ fontFamily: fontFamilies.heading, fontWeight: 700, fontSize: 40, lineHeight: 1, color: c.ink, marginBottom: 22 }}>{titulo.pequeno}</div>
          <div style={{ ...grande, fontSize: 138, color: c.amber }}>{titulo.grande}</div>
        </div>
      ) : null}
      {/* uma palavra por vez embaixo, com contador */}
      {i >= 0 && fim > 0 ? (
        <>
          <div style={{ position: "absolute", top: 142, width: 1080, display: "flex", justifyContent: "center", gap: 18, opacity: fim }}>
            {palavras.map((x, n) => <div key={x.texto} style={{ width: 150, height: 10, borderRadius: 5, background: n <= i ? c.amber : "rgba(238,242,245,.22)" }} />)}
          </div>
          <div key={i} style={{ position: "absolute", top: 1678, width: 1080, textAlign: "center", opacity: interpolate(fr - palavras[i].em, [0, 4], [0, 1], clamp) * fim, transform: `scale(${0.6 + 0.4 * mola(palavras[i].em)})` }}>
            <div style={{ ...grande, fontSize: 152, color: c.amber }}>{palavras[i].texto}</div>
          </div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};
