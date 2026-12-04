import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type LinhaDoTempo2Props = {
  /** Vídeo da pessoa, 9:16. O áudio é do chamador. */
  video: string;
  /** Pasta em public/ com o recorte 001.png, 002.png... no MESMO fps da composição. */
  pessoa: string;
  quadros: number;
  /** Quadro da composição em que o recorte começa (antes de `entra`). */
  recorteDe: number;
  /** Pasta em public/ com 8 imagens da biblioteca (01.jpg a 08.jpg). */
  midia: string;
  /** Vídeo 600x400 em public/ que toca no monitor a partir de `entra`. */
  monitor: string;
  /** Pasta com miniaturas do monitor (01.jpg...), uma a cada 10 quadros. */
  clipes: string;
  totalClipes: number;
  /** Volume (0 a 1) da voz, 50 valores por segundo, desde o início da composição. */
  onda: number[];
  /** Três palavras e o quadro em que cada uma acende. */
  blocos: string[];
  em: number[];
  entra: number;
  sai: number;
  /** Quanto a pessoa desce para a tela aparecer acima da cabeça (px). */
  desce?: number;
};

const LINHA = "rgba(238,242,245,.1)";
const TXT = "rgba(238,242,245,.55)";
const PPQ = 12; // pixels da timeline por quadro
const caixa = (x: number, y: number, w: number, h: number): React.CSSProperties => ({ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box" });
const rotulo: React.CSSProperties = { fontFamily: fontFamilies.heading, fontSize: 20, fontWeight: 700, color: TXT, whiteSpace: "nowrap" };

type TelaProps = Pick<LinhaDoTempo2Props, "midia" | "monitor" | "clipes" | "totalClipes" | "onda" | "blocos" | "em" | "entra" | "sai">;

const Tela: React.FC<TelaProps> = ({ midia, monitor, clipes, totalClipes, onda, blocos, em, entra, sai }) => {
  const fr = useCurrentFrame();
  const atual = em.filter((e) => fr >= e).length - 1;
  const x = (q: number) => 560 + (q - fr) * PPQ; // agulha parada em x=560
  const trilha = (nome: string, y: number, h: number) => (
    <>
      <div style={{ ...caixa(0, y, 1080, h), borderBottom: `2px solid ${LINHA}` }} />
      <div style={{ ...caixa(0, y, 96, h), ...rotulo, background: "#17191d", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 3 }}>{nome}</div>
    </>
  );
  return (
    <AbsoluteFill style={{ background: "#0f1013" }}>
      {/* barra de cima */}
      <div style={{ ...caixa(0, 0, 1080, 80), background: "#17191d", borderBottom: `2px solid ${LINHA}` }} />
      {[0, 1, 2].map((i) => <div key={i} style={{ ...caixa(28 + i * 34, 31, 18, 18), borderRadius: 9, background: "#4a4d54" }} />)}
      {["Mídia", "Corte", "Cor", "Som", "Exportar"].map((t, i) => (
        <div key={t} style={{ ...rotulo, position: "absolute", left: 280 + i * 140, top: 27, color: i === 1 ? c.amber : TXT }}>{t}</div>
      ))}
      {/* biblioteca de mídia: os personagens */}
      {Array.from({ length: 8 }, (_, i) => (
        <Img key={i} src={staticFile(`${midia}/0${i + 1}.jpg`)} style={{ ...caixa(16 + (i % 2) * 106, 96 + Math.floor(i / 2) * 102, 100, 94), objectFit: "cover", borderRadius: 8, border: `2px solid ${LINHA}` }} />
      ))}
      {/* monitor */}
      <div style={{ ...caixa(240, 96, 600, 400), borderRadius: 12, overflow: "hidden", background: "#000" }}>
        <Sequence from={entra} layout="none">
          <OffthreadVideo muted src={staticFile(monitor)} style={{ width: 600, height: 400 }} />
        </Sequence>
      </div>
      {/* ajustes */}
      {["Posição", "Escala", "Opacidade", "Exposição", "Contraste", "Saturação"].map((t, i) => {
        const v = 0.5 + 0.22 * Math.sin(i * 1.9) + interpolate(fr, [em[i % 3], em[i % 3] + 12], [0, 0.18 * (i % 2 ? -1 : 1)], clamp);
        return (
          <React.Fragment key={t}>
            <div style={{ ...rotulo, position: "absolute", left: 862, top: 100 + i * 68 }}>{t}</div>
            <div style={{ ...caixa(862, 140 + i * 68, 196, 6), background: "#2b2e34", borderRadius: 3 }} />
            <div style={{ ...caixa(862, 140 + i * 68, 196 * v, 6), background: c.amber, borderRadius: 3 }} />
            <div style={{ ...caixa(862 + 196 * v - 10, 133 + i * 68, 20, 20), borderRadius: 10, background: "#eef2f5" }} />
          </React.Fragment>
        );
      })}
      {/* controles de reprodução */}
      <div style={{ ...caixa(0, 508, 1080, 60), background: "#17191d", borderTop: `2px solid ${LINHA}`, borderBottom: `2px solid ${LINHA}` }} />
      <svg style={{ ...caixa(440, 520, 200, 36) }} viewBox="0 0 240 44" fill="#eef2f5">
        <path d="M30 8v28L8 22z M32 8h5v28h-5z" opacity=".6" />
        <rect x="104" y="6" width="11" height="32" rx="2" /><rect x="125" y="6" width="11" height="32" rx="2" />
        <path d="M210 8v28l22-14z M203 8h5v28h-5z" opacity=".6" />
      </svg>
      {/* régua */}
      {Array.from({ length: 50 }, (_, i) => i * 12 - 60).map((q) => (
        <div key={q} style={{ ...caixa(x(q), q % 60 === 0 ? 574 : 584, 2, q % 60 === 0 ? 24 : 14), background: "rgba(238,242,245,.35)" }} />
      ))}
      {trilha("T1", 604, 112)}
      {trilha("V2", 716, 150)}
      {trilha("V1", 866, 150)}
      {trilha("A1", 1016, 150)}
      {trilha("A2", 1166, 130)}
      {trilha("A3", 1296, 130)}
      {/* blocos de texto */}
      {blocos.map((t, i) => {
        const ini = em[i];
        const fim = em[i + 1] ?? sai + 30;
        const aceso = i === atual;
        return (
          <div key={t} style={{ ...caixa(x(ini), 612, (fim - ini) * PPQ - 6, 96), borderRadius: 12, overflow: "hidden", paddingLeft: 18, display: "flex", alignItems: "center", background: aceso ? c.amber : "#2a2620", border: `3px solid ${aceso ? "#fff3d6" : "rgba(217,164,65,.5)"}`, fontFamily: fontFamilies.display, fontSize: 60, lineHeight: 1, textTransform: "uppercase", color: aceso ? c.void : TXT, zIndex: aceso ? 2 : 1 }}>
            {t}
          </div>
        );
      })}
      {/* clipes dos personagens */}
      {Array.from({ length: totalClipes }, (_, i) => (
        <Img key={i} src={staticFile(`${clipes}/${String(i + 1).padStart(2, "0")}.jpg`)} style={{ ...caixa(x(entra + i * 10), 874, 10 * PPQ - 2, 134), objectFit: "cover", borderTop: "8px solid #4f7f8f" }} />
      ))}
      <div style={{ ...caixa(x(-40), 726, 127 * PPQ, 130), borderRadius: 10, background: "#26303a", border: `2px solid ${LINHA}` }} />
      <div style={{ ...caixa(x(em[1]), 726, 110 * PPQ, 130), borderRadius: 10, background: "#2d2a38", border: `2px solid ${LINHA}` }} />
      {/* voz: forma de onda real */}
      {onda.map((v, i) => (
        <div key={i} style={{ ...caixa(x(i * 0.6), 1091 - Math.max(2, v * 62), 4, 2 * Math.max(2, v * 62)), background: i * 0.6 < fr ? c.amber : "#5f8f7a", borderRadius: 2 }} />
      ))}
      <div style={{ ...caixa(x(0), 1176, 230 * PPQ, 110), borderRadius: 10, background: "#232830", border: `2px solid ${LINHA}` }} />
      {/* agulha */}
      <div style={{ ...caixa(558, 574, 4, 860), background: "#fff", zIndex: 4 }} />
      <div style={{ ...caixa(545, 566, 0, 0), borderLeft: "15px solid transparent", borderRight: "15px solid transparent", borderTop: "24px solid #fff", zIndex: 4 }} />
    </AbsoluteFill>
  );
};

/** Página de editor genérica atrás da pessoa recortada, com a timeline rodando. Aprovada pelo dono em 04/12/2026. Base 1080x1920. */
export const LinhaDoTempo2: React.FC<LinhaDoTempo2Props> = ({ video, pessoa, quadros, recorteDe, desce = 400, ...tela }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { entra, sai } = tela;
  const mola = spring({ frame: fr - entra - 2, fps, config: { damping: 12, stiffness: 150, mass: 0.8 } });
  const volta = interpolate(fr, [sai, sai + 7], [1, 0], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const some = interpolate(fr, [sai + 5, sai + 10], [1, 0], clamp);
  const ativo = fr >= entra && some > 0;
  const n = String(Math.min(Math.max(fr - recorteDe + 1, 1), quadros)).padStart(3, "0");
  return (
    <AbsoluteFill>
      <OffthreadVideo muted src={video} />
      {/* fundo fixo: o quique da página não deixa o quarto aparecer nas bordas */}
      {ativo ? <AbsoluteFill style={{ background: "#0f1013", opacity: interpolate(fr - entra, [0, 3], [0, 1], clamp) * some }} /> : null}
      {ativo ? (
        <AbsoluteFill style={{ opacity: interpolate(fr - entra, [0, 3], [0, 1], clamp) * some, transform: `scale(${1 + (1 - spring({ frame: fr - entra, fps, config: { damping: 11, stiffness: 160, mass: 0.8 } })) * 0.12})` }}>
          <Tela {...tela} />
        </AbsoluteFill>
      ) : null}
      {ativo ? <Img src={staticFile(`${pessoa}/${n}.png`)} style={{ position: "absolute", width: 1080, height: 1920, transform: `translateY(${mola * volta * desce}px)` }} /> : null}
    </AbsoluteFill>
  );
};
