import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";
import { TituloScript } from "../components/TituloScript";
import { Legendas } from "../components/Legendas";
import type { Caption } from "../../../tecnicas/legendas/texto";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CREME = "#f4efe4";
// posição do vídeo reduzido e do cartão
const S = 0.8;
const VX = 108;
const VY = 320;
const CARTAO = { x: 160, y: 730, w: 760, h: 1060 };

export type CartaoCremeProps = {
  /** Vídeo da pessoa, 9:16. O áudio é do chamador. */
  video: string;
  /** Pasta (dentro de public/) com o recorte da pessoa: 001.png, 002.png..., desde o quadro 0. */
  pessoa: string;
  /** Quantos quadros o recorte tem. */
  quadros: number;
  /** Títulos no alto: letra quadrada e uma palavra em pincel sobre marca-texto âmbar. */
  titulos: { de: number; linha1: string; prefixo?: string; palavra: string }[];
  /** Legenda com tempos; a palavra falada fica em âmbar. */
  captions: Caption[];
  selo?: string;
  entra?: number;
  /** Quadro em que volta à tela cheia (fim da fala). */
  sai: number;
};

/**
 * Destaque em creme: a pessoa salta para fora de um cartão, com a identidade CFDesigner.
 * Aprovado pelo dono em 05/12/2026. Base 1080x1920.
 */
export const CartaoCreme: React.FC<CartaoCremeProps> = ({ video: videoSrc, pessoa, quadros, titulos, captions, selo = "@CFDESIGNER.OFICIAL", entra = 6, sai }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mola = (em: number, d = 11) => spring({ frame: fr - em, fps, config: { damping: d, stiffness: 160, mass: 0.8 } });
  const volta = interpolate(fr, [sai, sai + 8], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const p = fr < entra ? 0 : mola(entra, 13) * volta; // 0 = tela cheia, 1 = no cartão
  const k = Math.min(Math.max(p, 0), 1);
  const t = (fr / fps) * Math.PI * 2;
  const wx = 4 * (0.7 * Math.sin(t * 0.3) + 0.3 * Math.sin(t * 0.55)) * k;
  const wy = 4 * (0.7 * Math.sin(t * 0.37 + 1) + 0.3 * Math.sin(t * 0.5)) * k;
  const s = 1 - (1 - S) * p;
  const vx = VX * p;
  const vy = VY * p;
  const x = CARTAO.x * k;
  const y = CARTAO.y * k;
  const w = 1080 + (CARTAO.w - 1080) * k;
  const h = 1920 + (CARTAO.h - 1920) * k;
  const video: React.CSSProperties = { position: "absolute", width: 1080, height: 1920, transformOrigin: "0 0" };
  const tit = [...titulos].reverse().find((v) => fr >= v.de);
  const fim = interpolate(fr, [sai, sai + 2], [1, 0], clamp);
  const n = String(Math.min(fr + 1, quadros)).padStart(3, "0");
  return (
    <AbsoluteFill style={{ background: CREME }}>
      {/* losangos tom sobre tom da marca */}
      <FundoCF variante="losangos" fundo={false} intensidade={0.9} cor={c.amber} />
      <AbsoluteFill style={{ transform: `translate(${wx}px, ${wy}px)` }}>
        {/* cartão: o vídeo visto pela janela */}
        <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", borderRadius: 36 * k, boxShadow: `0 40px 80px -30px rgba(60,40,10,${0.45 * k})` }}>
          <OffthreadVideo muted src={videoSrc} style={{ ...video, left: -x, top: -y, transform: `translate(${vx}px, ${vy}px) scale(${s})` }} />
        </div>
        <div style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", borderRadius: 36 * k, border: `${7 * k}px solid ${c.amber}` }} />
        {/* pessoa recortada: só o que passa do topo do cartão */}
        {p > 0.02 ? (
          <AbsoluteFill style={{ clipPath: `inset(0 0 ${1920 - y - 12}px 0)` }}>
            <Img src={staticFile(`${pessoa}/${n}.png`)} style={{ ...video, left: 0, top: 0, transform: `translate(${vx}px, ${vy}px) scale(${s})` }} />
          </AbsoluteFill>
        ) : null}
      </AbsoluteFill>
      {/* selo e título da marca (letra quadrada + pincel) */}
      {tit && fim > 0 ? (
        <>
          <div style={{ position: "absolute", top: 120, width: 1080, display: "flex", justifyContent: "center", alignItems: "center", gap: 18, opacity: fim * 0.85 }}>
            <div style={{ width: 12, height: 12, background: c.amber, transform: "rotate(45deg)" }} />
            <div style={{ fontFamily: fontFamilies.heading, fontWeight: 600, fontSize: 24, letterSpacing: "0.18em", color: c.void }}>{selo}</div>
          </div>
          <div key={tit.palavra} style={{ position: "absolute", top: 232, width: 1080, display: "flex", justifyContent: "center", textAlign: "center", opacity: interpolate(fr - tit.de, [0, 4], [0, 1], clamp) * fim, transform: `scale(${0.7 + 0.3 * mola(tit.de)})` }}>
            <TituloScript linha1={tit.linha1} prefixo={tit.prefixo} palavra={tit.palavra} tamanho={96} fonte={"damion"} fundo={"branco"} />
          </div>
        </>
      ) : null}
      {/* legenda da marca: palavra falada em âmbar */}
      {fim > 0 ? <AbsoluteFill style={{ opacity: fim, transformOrigin: "50% 76%", transform: "scale(0.88)" }}><Legendas captions={captions} /></AbsoluteFill> : null}
    </AbsoluteFill>
  );
};
