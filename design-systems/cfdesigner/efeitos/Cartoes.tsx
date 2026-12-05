import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CAIXA = { x: 140, y: 970, w: 800, h: 890 };

const traco = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
/** Ícones de traço prontos para os cartões. */
export const ICONES_CARTAO = {
  imagem: <><rect x={3} y={4} width={18} height={16} rx={2} {...traco} /><circle cx={9} cy={9.5} r={1.8} {...traco} /><path d="M4 18l5.5-5 3.500 3 3-3 4 4" {...traco} /></>,
  claquete: <><path d="M3 10h18v10H3z" {...traco} /><path d="M3 10l1-5 17 2-1 3M8 5.600 7 10M14 6.300 13 10" {...traco} /></>,
  ciclo: <><path d="M19 9a7.500 7.500 0 0 0-13.500-1M5 15a7.500 7.500 0 0 0 13.500 1" {...traco} /><path d="M5 4v4h4M19 20v-4h-4" {...traco} /></>,
};

export type Cartao = {
  nome: string;
  /** Quadro da palavra falada: o cartão vem para a frente. */
  em: number;
  /** Desenho em viewBox 24x24 (ver ICONES_CARTAO). */
  icone?: React.ReactNode;
  /** Foto no lugar do ícone (tem prioridade). */
  imagem?: string;
  /** objectPosition da foto, para enquadrar o assunto. */
  foco?: string;
};

export type CartoesProps = {
  /** Vídeo da pessoa, 9:16. O áudio é do chamador. */
  video: string;
  numero: string;
  /** Uma palavra curta, em pincel, ao lado do número. */
  palavra: string;
  /** Exatamente três, na ordem em que são falados. */
  cartoes: [Cartao, Cartao, Cartao];
  /** Quadro em que o vídeo desce para a caixa. */
  entra: number;
  /** Quadro em que volta à tela cheia (fim da fala). */
  sai: number;
  escuro?: boolean;
};

/** Leque de três cartões que gira a cada palavra. Aprovado pelo dono em 05/12/2026 (fundo creme). Base 1080x1920. */
export const Cartoes: React.FC<CartoesProps> = ({ video, numero, palavra, cartoes, entra, sai, escuro = false }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mola = (em: number, d = 11) => spring({ frame: fr - em, fps, config: { damping: d, stiffness: 160, mass: 0.8 } });
  const suave = (em: number) => spring({ frame: fr - em, fps, config: { damping: 16, stiffness: 120, mass: 0.8 } });
  const volta = interpolate(fr, [sai, sai + 8], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const p = fr < entra ? 0 : mola(entra, 14) * volta;
  const k = Math.min(Math.max(p, 0), 1);
  const fim = interpolate(fr, [sai, sai + 3], [1, 0], clamp);
  const t = (fr / fps) * Math.PI * 2;
  const wig = (n: number) => `translate(${4 * (0.7 * Math.sin(t * 0.3 + n) + 0.3 * Math.sin(t * 0.55 + n * 2)) * k}px, ${4 * (0.7 * Math.sin(t * 0.37 + n * 3) + 0.3 * Math.sin(t * 0.5 + n)) * k}px)`;
  // vídeo: tela cheia -> caixa embaixo
  const x = CAIXA.x * k;
  const y = CAIXA.y * k;
  const w = 1080 + (CAIXA.w - 1080) * k;
  const h = 1920 + (CAIXA.h - 1920) * k;
  const s = 1 - 0.2 * p;
  // cartão da frente (índice contínuo)
  const foco = 1 + cartoes.reduce((a, card, i) => a + (fr >= card.em ? suave(card.em) * (i === 0 ? -1 : 1) : 0), 0);
  const abre = fr < entra + 12 ? 0 : mola(entra + 12, 13);
  const sobe = (de: number) => {
    const q = interpolate(fr, [de, de + 0.15 * fps], [0, 1], clamp);
    return { position: "relative" as const, top: (1 - q) * (1 - q) * 40, opacity: q };
  };
  const inicio = entra + 6;
  const tinta = escuro ? "#fff" : c.void;
  return (
    <AbsoluteFill style={{ background: escuro ? c.void : "#f4efe4" }}>
      <FundoCF variante="losangos" fundo={false} intensidade={0.9} cor={c.amber} />
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h, overflow: "hidden", borderRadius: 36 * k, transform: wig(1), boxShadow: `0 40px 80px -30px rgba(40,25,5,${0.5 * k})` }}>
        <OffthreadVideo muted src={video} style={{ position: "absolute", width: 1080, height: 1920, left: -x, top: -y, transformOrigin: "0 0", transform: `translate(${108 * p}px, ${806 * p}px) scale(${s})` }} />
        <div style={{ position: "absolute", inset: 0, boxSizing: "border-box", borderRadius: 36 * k, border: `${6 * k}px solid ${c.amber}` }} />
      </div>
      {fim > 0 && fr >= entra + 4 ? (
        <AbsoluteFill style={{ opacity: fim }}>
          {/* título: o número primeiro, a palavra sobe letra por letra */}
          <div style={{ position: "absolute", top: 105, width: 1080, display: "flex", justifyContent: "center", alignItems: "baseline", gap: 30, transform: wig(0), lineHeight: 1 }}>
            <span style={{ fontFamily: fontFamilies.heading, fontWeight: 800, fontSize: 290, color: c.amber, display: "inline-block", opacity: interpolate(fr - inicio, [0, 4], [0, 1], clamp), transform: `scale(${0.65 + 0.35 * mola(inicio)})` }}>{numero}</span>
            <span style={{ position: "relative", fontFamily: fontFamilies.script, fontSize: 190, color: tinta, transform: "rotate(-4deg)" }}>
              {palavra.split("").map((l, i) => <span key={i} style={sobe(inicio + 7 + i * 0.03 * fps)}>{l}</span>)}
              <div style={{ position: "absolute", left: 0, bottom: -12, height: 10, borderRadius: 5, background: c.amber, width: `${100 * interpolate(fr, [inicio + 7, inicio + 18], [0, 1], clamp)}%` }} />
            </span>
          </div>
          {/* leque: o cartão da palavra falada vem para a frente */}
          {cartoes.map((card, i) => {
            const d = i - foco;
            const dist = Math.min(Math.abs(d), 2);
            // o segundo cartão do mesmo lado fica empilhado atrás, sem sair da tela
            const lado = Math.sign(d) * (Math.min(Math.abs(d), 1) + 0.22 * Math.max(0, dist - 1));
            const frente = Math.max(0, 1 - dist);
            const aceso = fr >= card.em ? frente : 0;
            const e = fr < entra + 8 + i * 3 ? 0 : mola(entra + 8 + i * 3);
            return (
              <div key={card.nome} style={{ position: "absolute", left: 540 - 195, top: 455, width: 390, height: 430, zIndex: 10 - Math.round(dist * 3), opacity: Math.min(1, e * 2), transform: `translate(${lado * 250 * abre}px, ${dist * 45 * abre}px) rotate(${lado * 11 * abre}deg) scale(${(0.8 + 0.2 * frente) * (0.6 + 0.4 * e)}) ${wig(i + 2)}` }}>
                <div style={{ width: "100%", height: "100%", boxSizing: "border-box", borderRadius: 36, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: card.imagem ? 0 : 26, overflow: "hidden", background: aceso > 0.5 ? "#fff" : "#1c1a17", color: aceso > 0.5 ? c.void : "#d9d4c7", border: `${aceso > 0.5 ? 7 : 2}px solid ${aceso > 0.5 ? c.amber : "rgba(217,164,65,0.45)"}`, boxShadow: "0 30px 50px -22px rgba(30,20,5,0.6)" }}>
                  {card.imagem ? (
                    <Img src={card.imagem} style={{ width: "100%", flex: 1, minHeight: 0, objectFit: "cover", objectPosition: card.foco ?? "50% 30%", filter: aceso > 0.5 ? undefined : "brightness(0.55) saturate(0.6)" }} />
                  ) : (
                    <svg width={210} height={210} viewBox="0 0 24 24" style={{ color: aceso > 0.5 ? c.amber : "#d9d4c7" }}>{card.icone}</svg>
                  )}
                  <div style={{ fontFamily: fontFamilies.heading, fontWeight: 800, fontSize: 44, opacity: fr >= card.em ? 1 : 0, ...(card.imagem ? { height: 96, lineHeight: "96px", flexShrink: 0 } : null) }}>{card.nome}</div>
                </div>
              </div>
            );
          })}
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
