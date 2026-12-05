import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, Sequence, interpolate, useCurrentFrame } from "remotion";
import { FilmGrain } from "./FilmGrain";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CIMA = 240;
const BAIXO = 420;
const COR = "saturate(.78) contrast(1.1) sepia(.12) brightness(.97)";

export type DocumentarioProps = {
  /** Vídeo da pessoa, 9:16. O áudio é do chamador. */
  video: string;
  /** Capítulo na faixa de cima, nos primeiros 3 s. */
  capitulo: { numero: string; titulo: string };
  /** Legendas da abertura, na faixa de baixo (quadros). */
  legendas: { de: number; ate: number; texto: string }[];
  /** Cortes 9:16 enquanto a voz continua; `baixa` empurra a imagem para a faixa não cortar a cabeça. */
  cenas: { de: number; ate: number; video: string; titulo: string; baixa?: number }[];
  /** Quadro em que as faixas abrem: logo que a última palavra termina. */
  sai: number;
};

/** Trecho de documentário: faixas de cinema com o fundo da marca, cor de filme, grão e cortes narrados. Aprovado pelo dono em 04/12/2026. Base 1080x1920. */
export const Documentario: React.FC<DocumentarioProps> = ({ video, capitulo, legendas, cenas, sai }) => {
  const fr = useCurrentFrame();
  const abre = interpolate(fr, [0, 16], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const fecha = interpolate(fr, [sai, sai + 8], [1, 0], { ...clamp, easing: Easing.in(Easing.cubic) });
  const p = abre * fecha;
  const cena = cenas.find((s) => fr >= s.de && fr < s.ate);
  const legenda = legendas.find((s) => fr >= s.de && fr < s.ate);
  // cor e aproximação voltam ao normal junto com as faixas
  const cor = `saturate(${1 - 0.22 * p}) contrast(${1 + 0.1 * p}) sepia(${0.12 * p}) brightness(${1 - 0.03 * p})`;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ filter: cor, transform: `scale(${1 + interpolate(fr, [0, sai], [0, 0.04], clamp) * fecha})`, transformOrigin: "50% 40%" }}>
        <OffthreadVideo muted src={video} />
      </AbsoluteFill>
      {cenas.map((s, i) => (
        <Sequence key={i} from={s.de} durationInFrames={s.ate - s.de}>
          <AbsoluteFill style={{ filter: COR, transform: `translateY(${s.baixa ?? 0}px) scale(${interpolate(fr, [s.de, s.ate], [1.02, 1.09], clamp)})` }}>
            <OffthreadVideo muted src={s.video} />
          </AbsoluteFill>
        </Sequence>
      ))}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 60% at 50% 45%, transparent 55%, rgba(0,0,0,.5))", opacity: p }} />
      <FilmGrain opacity={0.14 * p} />
      {/* faixas com o fundo em grade da marca, o mesmo desenho em cima e embaixo */}
      {[
        { altura: CIMA * p, topo: 0, desloca: 0, foco: CIMA / 2 },
        { altura: BAIXO * p, topo: 1920 - BAIXO * p, desloca: BAIXO * p - 1920, foco: 1920 - BAIXO / 2 },
      ].map((faixa, i) => (
        <div key={i} style={{ position: "absolute", left: 0, top: faixa.topo, width: 1080, height: faixa.altura, overflow: "hidden", zIndex: 4 }}>
          <div style={{ position: "absolute", left: 0, top: faixa.desloca, width: 1080, height: 1920 }}>
            <FundoCF variante="grade" intensidade={1.8} foco={{ x: 0.5, y: faixa.foco / 1920 }} />
          </div>
        </div>
      ))}
      {/* capítulo, na faixa de cima */}
      <div style={{ position: "absolute", top: 96, width: 1080, textAlign: "center", zIndex: 5, opacity: interpolate(fr, [14, 26, 82, 90], [0, 1, 1, 0], clamp) }}>
        <div style={{ fontFamily: fontFamilies.heading, fontWeight: 700, fontSize: 28, letterSpacing: 12, lineHeight: 1, color: c.amber, textTransform: "uppercase" }}>{capitulo.numero}</div>
        <div style={{ fontFamily: fontFamilies.display, fontSize: 92, letterSpacing: 4, lineHeight: 0.9, marginTop: 10, color: c.ink, textTransform: "uppercase" }}>{capitulo.titulo}</div>
      </div>
      {/* legenda, na faixa de baixo */}
      {legenda ? (
        <div style={{ position: "absolute", top: 1540, width: 1080, textAlign: "center", zIndex: 5, fontFamily: fontFamilies.heading, fontWeight: 700, fontSize: 40, color: "rgba(238,242,245,.92)" }}>{legenda.texto}</div>
      ) : null}
      {cena ? (
        <div style={{ position: "absolute", top: 1540, width: 1080, textAlign: "center", zIndex: 5, opacity: interpolate(fr - cena.de, [0, 6], [0, 1], clamp), transform: `translateY(${interpolate(fr - cena.de, [0, 10], [24, 0], { ...clamp, easing: Easing.out(Easing.cubic) })}px)` }}>
          <div style={{ fontFamily: fontFamilies.heading, fontWeight: 700, fontSize: 28, letterSpacing: 12, lineHeight: 1, color: c.amber }}>{String(cenas.indexOf(cena) + 1).padStart(2, "0")}</div>
          <div style={{ fontFamily: fontFamilies.display, fontSize: 104, letterSpacing: 6, lineHeight: 0.9, marginTop: 10, color: c.ink, textTransform: "uppercase" }}>{cena.titulo}</div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
