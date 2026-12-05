import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const linha = "M40,270 C80,268 110,248 150,240 C260,220 360,205 460,175 C560,146 660,140 760,105";
const POSICOES = [
  { x: 150, y: 240 },
  { x: 460, y: 175 },
  { x: 760, y: 105 },
];
const vidro: React.CSSProperties = {
  position: "absolute",
  left: 80,
  width: 920,
  boxSizing: "border-box",
  background: "linear-gradient(135deg,rgba(11,12,14,.82),rgba(217,164,65,.2))",
  border: "2px solid rgba(217,164,65,.6)",
  boxShadow: "0 30px 50px -22px rgba(0,0,0,.8)",
};

export type BarraDeEnvioProps = {
  /** Vídeo da pessoa, 9:16. O áudio é do chamador. */
  video: string;
  /** Texto digitado na barra (curto, uma linha). */
  texto: string;
  painelTitulo: string;
  /** Exatamente três pontos do gráfico, um por palavra falada. */
  marcos: [Marco, Marco, Marco];
  entra?: number;
  /** Quadro em que o botão de enviar é apertado. */
  envia?: number;
  /** Quanto o vídeo desce, em px, para abrir espaço acima da cabeça. */
  desce?: number;
  /** Quadro em que volta ao normal (fim da última palavra). */
  sai: number;
};

type Marco = { texto: string; em: number };

/** Barra que digita e envia, com gráfico que sobe a cada palavra. Aprovada pelo dono em 05/12/2026. Base 1080x1920. */
export const BarraDeEnvio: React.FC<BarraDeEnvioProps> = ({ video, texto, painelTitulo, marcos, entra = 6, envia = 62, desce = 430, sai }) => {
  const pontos = POSICOES.map((x, i) => ({ ...x, ...marcos[i] }));
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mola = (em: number, d = 11) => spring({ frame: fr - em, fps, config: { damping: d, stiffness: 160, mass: 0.8 } });
  const volta = interpolate(fr, [sai, sai + 8], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const p = (fr < entra ? 0 : mola(entra, 16)) * volta; // 0 = vídeo no lugar, 1 = vídeo mais baixo
  const some = interpolate(fr, [sai, sai + 4], [1, 0], clamp);
  const t = (fr / fps) * Math.PI * 2;
  const mover = (fase: number) => `translate(${4 * (0.7 * Math.sin(t * 0.3 + fase) + 0.3 * Math.sin(t * 0.55 + fase * 2))}px, ${4 * (0.7 * Math.sin(t * 0.37 + fase * 3) + 0.3 * Math.sin(t * 0.5 + fase))}px)`;
  const entrada = (em: number) => ({ opacity: interpolate(fr - em, [0, 4], [0, 1], clamp) * some, esc: 0.65 + 0.35 * mola(em) });
  const barra = entrada(entra + 4);
  const quadro = entrada(envia + 4);
  const letras = Math.round(interpolate(fr, [entra + 10, envia - 10], [0, texto.length], clamp));
  const clique = interpolate(fr, [envia - 3, envia, envia + 6], [1, 0.8, 1], clamp);
  // a linha desenha até o ponto de cada palavra
  const ate = interpolate(fr, [envia + 8, pontos[0].em, pontos[1].em - 13, pontos[1].em, pontos[2].em - 13, pontos[2].em], [40, 150, 150, 460, 460, 760], clamp);
  return (
    <AbsoluteFill style={{ background: c.void }}>
      <FundoCF variante="grade" intensidade={1.8} />
      {/* o vídeo desce para abrir espaço acima da cabeça, sem recorte */}
      <div style={{ position: "absolute", left: 0, top: desce * p, width: 1080, height: 1920, WebkitMaskImage: p > 0.01 ? `linear-gradient(to bottom, transparent 0, #000 ${260 * Math.min(p, 1)}px)` : undefined }}>
        <OffthreadVideo muted src={video} style={{ width: 1080, height: 1920 }} />
      </div>
      {fr >= entra + 4 && some > 0 ? (
        <div style={{ ...vidro, top: 150, height: 130, borderRadius: 65, display: "flex", alignItems: "center", padding: "0 18px 0 46px", gap: 26, opacity: barra.opacity, transform: `${mover(1)} scale(${barra.esc})` }}>
          <div style={{ width: 22, height: 22, background: c.amber, transform: "rotate(45deg)" }} />
          <div style={{ flex: 1, fontFamily: fontFamilies.heading, fontWeight: 700, fontSize: 52, lineHeight: 1, color: c.ink, whiteSpace: "pre" }}>
            {texto.slice(0, letras)}
            <span style={{ display: "inline-block", width: 4, height: 52, marginLeft: 6, verticalAlign: "text-bottom", background: c.amber, opacity: fr < envia && Math.floor(fr / 8) % 2 === 0 ? 1 : 0 }} />
          </div>
          <div style={{ width: 96, height: 96, borderRadius: 48, background: c.amber, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${clique})` }}>
            <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke={c.void} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 19V5M5 12l7-7 7 7" />
            </svg>
          </div>
        </div>
      ) : null}
      {fr >= envia + 4 && some > 0 ? (
        <div style={{ ...vidro, top: 312, height: 340, borderRadius: 28, opacity: quadro.opacity, transform: `${mover(3)} scale(${quadro.esc})` }}>
          <div style={{ position: "absolute", left: 40, top: 28, fontFamily: fontFamilies.display, textTransform: "uppercase", fontSize: 64, lineHeight: 0.86, color: c.amber }}>{painelTitulo}</div>
          <svg width="916" height="336" style={{ position: "absolute", left: 0, top: 0 }}>
            <defs>
              <clipPath id="ate"><rect x="0" y="0" width={ate} height="336" /></clipPath>
            </defs>
            {[130, 200, 270].map((y) => <line key={y} x1="40" x2="876" y1={y} y2={y} stroke="rgba(238,242,245,.12)" strokeWidth="2" />)}
            <path d={linha} fill="none" stroke={c.amber} strokeWidth="6" strokeLinecap="round" clipPath="url(#ate)" />
            {pontos.map((x) => (fr >= x.em ? <circle key={x.texto} cx={x.x} cy={x.y} r={15 * mola(x.em)} fill="#fff" stroke={c.amber} strokeWidth="6" /> : null))}
          </svg>
          {pontos.map((x) =>
            fr >= x.em ? (
              <div key={x.texto} style={{ position: "absolute", left: x.x - 160, top: x.y - 66, width: 320, textAlign: "center", fontFamily: fontFamilies.heading, fontWeight: 700, fontSize: 36, lineHeight: 1, color: c.ink, opacity: interpolate(fr - x.em, [0, 4], [0, 1], clamp), transform: `translateY(${(1 - mola(x.em)) * 24}px)` }}>{x.texto}</div>
            ) : null,
          )}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
