import React from "react";
import { AbsoluteFill, OffthreadVideo, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const grande: React.CSSProperties = { fontFamily: fontFamilies.display, textTransform: "uppercase", lineHeight: 0.84, whiteSpace: "nowrap" };

export type TituloLaranjaProps = {
  /** Vídeo da pessoa, 9:16. O áudio é do chamador. */
  video: string;
  /** Títulos da abertura: linha pequena em branco e palavra grande em dourado. */
  frases: { de: number; ate: number; pequeno: string; grande: string; tam: number }[];
  /** Uma caixinha por palavra, empilhando. */
  blocos: { texto: string; em: number }[];
  /** Quadro em que as caixinhas saem (fim da última palavra). */
  sai: number;
};

/** Títulos dourados no peito e caixinhas laranja com letra branca. Aprovado pelo dono em 04/12/2026. Base 1080x1920. */
export const TituloLaranja: React.FC<TituloLaranjaProps> = ({ video, frases, blocos, sai }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mola = (em: number) => spring({ frame: fr - em, fps, config: { damping: 12, stiffness: 170, mass: 0.8 } });
  const fora = fr - sai;
  const frase = frases.find((x) => fr >= x.de && fr < x.ate);
  const saiBloco = interpolate(fora, [0, 3, 6], [1, 1.06, 0.6], clamp);
  return (
    <AbsoluteFill>
      <OffthreadVideo muted src={video} />
      {/* sombra só embaixo, para o laranja ter contraste */}
      <AbsoluteFill style={{ background: "linear-gradient(transparent 62%, rgba(11,12,14,.72))", opacity: interpolate(fr, [frases[0] ? frases[0].de - 2 : 0, (frases[0]?.de ?? 0) + 6], [0, 1], clamp) * interpolate(fora, [0, 6], [1, 0], clamp) }} />
      {frase ? (
        <div style={{ position: "absolute", top: 1370, width: 1080, textAlign: "center", opacity: interpolate(fr, [frase.ate - 3, frase.ate], [1, 0], clamp) }}>
          <div style={{ fontFamily: fontFamilies.heading, fontWeight: 700, fontSize: 52, lineHeight: 1, color: c.ink, marginBottom: 28, opacity: interpolate(fr - frase.de, [0, 5], [0, 1], clamp), textShadow: "0 4px 20px rgba(11,12,14,.6)" }}>{frase.pequeno}</div>
          {/* a palavra grande sobe por dentro de uma janela */}
          <div style={{ overflow: "hidden", paddingTop: 50, marginTop: -50, paddingBottom: 6 }}>
            <div style={{ ...grande, fontSize: frase.tam, color: c.amber, textShadow: "0 6px 28px rgba(11,12,14,.55)", transform: `translateY(${(1 - mola(frase.de + 3)) * 105}%)` }}>{frase.grande}</div>
          </div>
        </div>
      ) : null}
      {/* uma caixinha laranja por palavra, com bounce, empilhando */}
      {fora < 6 ? (
        <div style={{ position: "absolute", top: 1305, width: 1080, display: "flex", flexDirection: "column", alignItems: "center", gap: 12, transform: `scale(${saiBloco})`, opacity: interpolate(fora, [3, 6], [1, 0], clamp) }}>
          {blocos.map((b, i) => {
            if (fr < b.em) return null;
            // o mesmo wiggle sutil dos cartões da tela dividida (4 px)
            const t = (fr / fps) * Math.PI * 2;
            const fase = i * 2.1;
            const x = 4 * (0.7 * Math.sin(t * 0.3 + fase) + 0.3 * Math.sin(t * 0.55 + fase * 2));
            const y = 4 * (0.7 * Math.sin(t * 0.37 + fase * 3) + 0.3 * Math.sin(t * 0.5 + fase));
            const escala = 0.6 + 0.4 * spring({ frame: fr - b.em, fps, config: { damping: 11, stiffness: 170, mass: 0.8 } });
            return (
              <div key={b.texto} style={{ transform: `translate(${x}px, ${y}px) scale(${escala})`, opacity: interpolate(fr - b.em, [0, 4], [0, 1], clamp), background: c.amber, border: "3px solid #fff", borderRadius: 14, padding: "16px 36px 12px", boxShadow: "0 18px 36px -14px rgba(0,0,0,.6)" }}>
                <div style={{ ...grande, fontSize: 124, color: "#fff", textShadow: "0 3px 10px rgba(80,50,5,.45)" }}>{b.texto}</div>
              </div>
            );
          })}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
