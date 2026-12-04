import React from "react";
import { AbsoluteFill, interpolate, OffthreadVideo, useCurrentFrame, useVideoConfig } from "remotion";
import { colors } from "../tokens";
import { TextoAtras, type ParteTextoAtras } from "./TextoAtras";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export type HolofoteProps = {
  /** Vídeo da pessoa, 9:16 (URL ou staticFile). O áudio é do chamador. */
  video: string;
  /** Pasta em public/ com o recorte 001.png, 002.png... no MESMO fps da composição. */
  pessoa: string;
  quadros: number;
  linhas: ParteTextoAtras[][];
  /** Quadro em que o texto sobe. */
  entra: number;
  /** Base do bloco de texto, em % da altura. */
  fundoPct?: number;
  /** Legenda curta antes do texto grande (sem ponto final). */
  legenda?: { texto: string; de: number; ate: number };
};

/** Fundo escurece, luz âmbar e texto gigante atrás da pessoa. Aprovado pelo dono em 04/12/2026. */
export const Holofote: React.FC<HolofoteProps> = ({ video, pessoa, quadros, linhas, entra, fundoPct = 27.5, legenda }) => {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const k = width / 1080;
  const luz = interpolate(f, [entra - 4, entra + 10], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <OffthreadVideo muted src={video} />
      <AbsoluteFill
        style={{
          opacity: luz,
          background: "radial-gradient(ellipse 60% 35% at 45% 30%,rgba(217,164,65,.20),rgba(11,12,14,.82) 100%)",
        }}
      />
      <TextoAtras pessoa={pessoa} quadros={quadros} entra={entra} escurece={0} fundoPct={fundoPct} linhas={linhas} bounce />
      {legenda && f >= legenda.de && f < legenda.ate ? (
        <div
          style={{
            position: "absolute",
            top: 1360 * k,
            width: "100%",
            textAlign: "center",
            fontFamily: "Montserrat",
            fontWeight: 700,
            fontSize: 60 * k,
            color: c.ink,
            WebkitTextStroke: `${6 * k}px #000`,
            paintOrder: "stroke fill",
          }}
        >
          {legenda.texto}
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
