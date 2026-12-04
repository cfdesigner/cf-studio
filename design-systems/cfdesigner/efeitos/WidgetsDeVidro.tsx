import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type WidgetsDeVidroProps = {
  /** Vídeo da pessoa, 9:16. O áudio é do chamador. */
  video: string;
  /** Pasta em public/ com o recorte 001.png, 002.png... no MESMO fps da composição. */
  pessoa: string;
  quadros: number;
  /** Quadro da composição em que o recorte começa. */
  recorteDe: number;
  /** Cartão à esquerda, atrás da pessoa: 3 imagens. */
  referencia: { titulo: string; entra: number; imagens: string[] };
  /** Cartão à direita, atrás da pessoa: 1 imagem numa grade de câmera. */
  direcao: { titulo: string; entra: number; imagem: string };
  /** Cartão na frente, sobre o peito: 3 cenas do mesmo personagem, cada uma com um visto. */
  consistencia: { titulo: string; entra: number; imagens: string[] };
  /** Quadro em que os três começam a sair. */
  sai: number;
};

const icones = {
  ref: <><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="9" cy="9" r="2" /><path d="M21 16l-5-5L5 21" /></>,
  dir: <><path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="M3 9l2-5 16 3-.5 2M8 4.6l2 4.4M14 5.7l2 3.3" /></>,
  con: <><path d="M4 12.5l5 5L20 6.5" /></>,
};

const Cartao: React.FC<{ entra: number; sai: number; x: number; y: number; w: number; h: number; giro: number; fase: number; icone: React.ReactNode; titulo: string; children: React.ReactNode }> = ({ entra, sai, x, y, w, h, giro, fase, icone, titulo, children }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const saida = Math.round(0.2 * fps);
  const fora = fr - sai;
  if (fr < entra || fora >= saida) return null;
  const mola = spring({ frame: fr - entra, fps, config: { damping: 11, stiffness: 170, mass: 0.8 } });
  const escala = fora < 0 ? 0.6 + 0.4 * mola : interpolate(fora, [0, saida / 2, saida], [1, 1.07, 0.65], clamp);
  const t = (fr / fps) * Math.PI * 2;
  const flutua = 7 * Math.sin(t * 0.3 + fase);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", padding: 22, borderRadius: 40, background: "linear-gradient(150deg,rgba(238,242,245,.22),rgba(11,12,14,.42))", backdropFilter: "blur(26px) saturate(1.3)", border: "2px solid rgba(238,242,245,.38)", boxShadow: "0 40px 70px -28px rgba(0,0,0,.7)", opacity: interpolate(fr - entra, [0, 4], [0, 1], clamp) * interpolate(fora, [saida / 2, saida], [1, 0], clamp), transform: `translateY(${flutua}px) perspective(1400px) rotateY(${giro}deg) scale(${escala})` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
        <div style={{ width: 56, height: 56, borderRadius: 16, background: c.amber, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={c.void} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{icone}</svg>
        </div>
        <div style={{ fontFamily: fontFamilies.display, fontSize: 58, lineHeight: 1, color: c.ink, textTransform: "uppercase" }}>{titulo}</div>
      </div>
      {children}
    </div>
  );
};

/** Três cartões de vidro fosco com bounce. Aprovado pelo dono em 04/12/2026. Base 1080x1920. */
export const WidgetsDeVidro: React.FC<WidgetsDeVidroProps> = ({ video, pessoa, quadros, recorteDe, referencia, direcao, consistencia, sai }) => {
  const fr = useCurrentFrame();
  const n = String(Math.min(Math.max(fr - recorteDe + 1, 1), quadros)).padStart(3, "0");
  const surge = (q: number) => interpolate(fr, [q, q + 6], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <OffthreadVideo muted src={video} />
      {/* atrás da pessoa */}
      <Cartao sai={sai} entra={referencia.entra} x={30} y={70} w={480} h={316} giro={14} fase={0} icone={icones.ref} titulo={referencia.titulo}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {referencia.imagens.map((src, k) => <Img key={src} src={src} style={{ width: 136, height: 190, objectFit: "cover", borderRadius: 18, opacity: surge(referencia.entra + 3 + k * 4) }} />)}
        </div>
      </Cartao>
      <Cartao sai={sai} entra={direcao.entra} x={570} y={70} w={480} h={316} giro={-14} fase={2} icone={icones.dir} titulo={direcao.titulo}>
        <div style={{ position: "relative", width: 432, height: 190, borderRadius: 18, overflow: "hidden" }}>
          <Img src={direcao.imagem} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", transform: `scale(${interpolate(fr, [direcao.entra, sai], [1.25, 1.02], clamp)})` }} />
          <svg width="432" height="190" style={{ position: "absolute", inset: 0 }} stroke="rgba(238,242,245,.6)" strokeWidth="2" fill="none">
            <path d="M144 0v190M288 0v190M0 63h432M0 127h432" />
            <path stroke={c.amber} strokeWidth="6" d="M16 48V16h32M384 16h32v32M416 142v32h-32M48 174H16v-32" />
          </svg>
        </div>
      </Cartao>
      {fr >= recorteDe ? <Img src={staticFile(`${pessoa}/${n}.png`)} style={{ position: "absolute", width: 1080, height: 1920 }} /> : null}
      {/* na frente, sobre o peito */}
      <Cartao sai={sai} entra={consistencia.entra} x={170} y={1330} w={740} h={380} giro={0} fase={4} icone={icones.con} titulo={consistencia.titulo}>
        <div style={{ display: "flex", gap: 12 }}>
          {consistencia.imagens.map((src, i) => (
            <div key={src} style={{ position: "relative", opacity: surge(consistencia.entra + 8 + i * 6) }}>
              <Img src={src} style={{ width: 224, height: 258, objectFit: "cover", borderRadius: 18, display: "block" }} />
              <div style={{ position: "absolute", right: 10, bottom: 10, width: 48, height: 48, borderRadius: 24, background: c.amber, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${surge(consistencia.entra + 13 + i * 6)})` }}>
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={c.void} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">{icones.con}</svg>
              </div>
            </div>
          ))}
        </div>
      </Cartao>
    </AbsoluteFill>
  );
};
