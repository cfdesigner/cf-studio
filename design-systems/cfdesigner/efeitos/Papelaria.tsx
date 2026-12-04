import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import kraft from "../assets/imagery/papel-kraft.jpg";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type PapelariaProps = {
  /** Vídeo da pessoa, 9:16. O áudio é do chamador. */
  video: string;
  /** Pasta em public/ com o recorte 001.png, 002.png... no MESMO fps da composição. */
  pessoa: string;
  quadros: number;
  /** Quadro da composição em que o recorte começa. */
  recorteDe: number;
  /** Polaroid no topo, à esquerda. */
  referencia: { titulo: string; entra: number; imagem: string };
  /** Papel rasgado no topo, à direita, com a seta desenhada. */
  direcao: { titulo: string; entra: number; imagem: string };
  /** Tira de 3 fotos no peito (sem fita: na frente da pessoa não há onde colar). */
  consistencia: { titulo: string; entra: number; imagens: string[] };
  /** Quadro em que o mural entra e em que sai (sai = fim da última palavra). */
  entra: number;
  sai: number;
  /** Quanto a pessoa desce (px). */
  desce?: number;
};

const PAPEL = "#f4efe4";
const RASGADO = "polygon(0 3%,8% 0,19% 2%,31% 0,44% 3%,57% 1%,70% 3%,83% 0,93% 2%,100% 0,99% 22%,100% 47%,98% 71%,100% 97%,90% 100%,76% 97%,63% 100%,49% 98%,36% 100%,22% 97%,10% 100%,0 98%,2% 74%,0 49%,1% 24%)";

const Fita: React.FC<{ x: number; y: number; giro: number }> = ({ x, y, giro }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 150, height: 46, background: "rgba(233,214,160,.78)", transform: `rotate(${giro}deg)`, boxShadow: "0 2px 6px rgba(0,0,0,.18)" }} />
);

/** Um recorte que é "colado" na parede: chega grande e assenta; depois treme de leve, como stop motion. */
const Colado: React.FC<{ em: number; sai: number; x: number; y: number; giro: number; children: React.ReactNode }> = ({ em, sai, x, y, giro, children }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fora = fr - sai;
  if (fr < em || fora >= 6) return null;
  const mola = spring({ frame: fr - em, fps, config: { damping: 11, stiffness: 190, mass: 0.8 } });
  const treme = [0, 0.5, -0.3, 0.2][Math.floor(fr / 5) % 4];
  return (
    <div style={{ position: "absolute", left: x, top: y, opacity: interpolate(fr - em, [0, 2], [0, 1], clamp) * interpolate(fora, [3, 6], [1, 0], clamp), transform: `scale(${(1.35 - 0.35 * mola) * interpolate(fora, [0, 3, 6], [1, 1.07, 0.65], clamp)}) rotate(${giro + (1 - mola) * giro * 2 + treme}deg)`, filter: "drop-shadow(0 18px 18px rgba(40,24,10,.45))" }}>
      {children}
    </div>
  );
};

const letra: React.CSSProperties = { fontFamily: fontFamilies.script, color: c.void, textAlign: "center", lineHeight: 0.9, whiteSpace: "nowrap" };

/** Mural de papel kraft, pessoa com borda de adesivo e recortes colados. Aprovado pelo dono em 04/12/2026. Base 1080x1920. */
export const Papelaria: React.FC<PapelariaProps> = ({ video, pessoa, quadros, recorteDe, referencia, direcao, consistencia, entra, sai, desce = 150 }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = String(Math.min(Math.max(fr - recorteDe + 1, 1), quadros)).padStart(3, "0");
  const fora = fr - sai;
  const parede = interpolate(fr, [entra, entra + 3], [0, 1], clamp) * interpolate(fora, [3, 8], [1, 0], clamp);
  const descida = spring({ frame: fr - entra - 2, fps, config: { damping: 12, stiffness: 150, mass: 0.8 } }) * interpolate(fora, [0, 7], [1, 0], clamp) * desce;
  const borda = `drop-shadow(7px 0 0 ${PAPEL}) drop-shadow(-7px 0 0 ${PAPEL}) drop-shadow(0 -7px 0 ${PAPEL}) drop-shadow(0 20px 24px rgba(40,24,10,.5))`;
  const traco = interpolate(fr, [direcao.entra + 5, direcao.entra + 17], [1, 0], clamp);
  return (
    <AbsoluteFill>
      <OffthreadVideo muted src={video} />
      {parede > 0 ? <Img src={kraft} style={{ position: "absolute", width: 1080, height: 1920, opacity: parede }} /> : null}
      {/* referência: polaroids */}
      <Colado sai={sai} em={referencia.entra} x={46} y={100} giro={-5}>
        <div style={{ width: 420, background: PAPEL, padding: "20px 20px 14px", boxSizing: "border-box" }}>
          <Img src={referencia.imagem} style={{ width: 380, height: 300, objectFit: "cover", display: "block" }} />
          <div style={{ ...letra, fontSize: 70, paddingTop: 16, paddingBottom: 6 }}>{referencia.titulo}</div>
        </div>
        <Fita x={135} y={-22} giro={3} />
      </Colado>
      {/* direção: papel rasgado com o quadro e uma seta desenhada */}
      <Colado sai={sai} em={direcao.entra} x={570} y={130} giro={4}>
        <div style={{ width: 460, background: PAPEL, clipPath: RASGADO, padding: "30px 26px 24px", boxSizing: "border-box" }}>
          <div style={{ position: "relative", border: `5px solid ${c.void}`, height: 250 }}>
            <Img src={direcao.imagem} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 22%", display: "block", filter: "grayscale(.35) contrast(1.05)" }} />
            <svg width="398" height="240" style={{ position: "absolute", inset: 0 }} fill="none" stroke={c.amber} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M40 200 C 120 230, 250 220, 320 120 M320 120 l-42 8 M320 120 l4 44" pathLength="1" strokeDasharray="1" strokeDashoffset={traco} />
            </svg>
          </div>
          <div style={{ ...letra, fontSize: 70, paddingTop: 18, paddingBottom: 8 }}>{direcao.titulo}</div>
        </div>
        <Fita x={310} y={-14} giro={32} />
      </Colado>
      {fr >= recorteDe && parede > 0 ? <Img src={staticFile(`${pessoa}/${n}.png`)} style={{ position: "absolute", width: 1080, height: 1920, transform: `translateY(${descida}px)`, filter: borda, opacity: fora >= 5 ? parede : 1 }} /> : null}
      {/* consistência: tira de três fotos, na frente, sobre o peito */}
      <Colado sai={sai} em={consistencia.entra} x={130} y={1440} giro={-2}>
        <div style={{ width: 820, background: PAPEL, clipPath: RASGADO, padding: "28px 26px 12px", boxSizing: "border-box" }}>
          <div style={{ display: "flex", gap: 14 }}>
            {consistencia.imagens.map((src) => <Img key={src} src={src} style={{ width: 246, height: 220, objectFit: "cover", objectPosition: "50% 30%", display: "block" }} />)}
          </div>
          <div style={{ ...letra, fontSize: 72, paddingTop: 16, paddingBottom: 14 }}>{consistencia.titulo}</div>
        </div>
      </Colado>
    </AbsoluteFill>
  );
};
