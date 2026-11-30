// Transformação do ep. 05 (você, robô, alienígena, você) com transições do @remotion/transitions (sem glitch).
// Os três clipes têm o mesmo movimento: cada trecho lê o clipe no MESMO instante da linha do tempo (sem pulo).
// Os vídeos ficam em public/entrada/ep05/ (eu.mp4, alien.mp4, robo.mp4), que é ignorado pelo git.
import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";
import { linearTiming, TransitionSeries, type TransitionPresentation } from "@remotion/transitions";
import { clockWipe } from "@remotion/transitions/clock-wipe";
import { iris } from "@remotion/transitions/iris";
import { slide } from "@remotion/transitions/slide";
import { flip } from "@remotion/transitions/flip";
import { fade } from "@remotion/transitions/fade";

export type TipoTransicao = "relogio" | "iris" | "deslize" | "giro" | "fusao";
export const EP05_TRANSF_FRAMES = 192; // 8 s a 24 fps
const W = 1080;
const H = 1920;
const T = 12; // duração de cada transição (0,5 s)
const ORDEM = ["eu", "robo", "alien", "eu"] as const;
// cortes em 2 s, 4 s e 6 s; cada trecho cobre a sua parte mais metade da transição de cada lado
const INI = [0, 42, 90, 138];
const DUR = [54, 60, 60, 54];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const presentation = (t: TipoTransicao): TransitionPresentation<any> => {
  switch (t) {
    case "relogio":
      return clockWipe({ width: W, height: H });
    case "iris":
      return iris({ width: W, height: H });
    case "deslize":
      return slide({ direction: "from-right" });
    case "giro":
      return flip({ direction: "from-right" });
    default:
      return fade();
  }
};

export const Ep05Transformacao: React.FC<{ transicao?: TipoTransicao }> = ({
  transicao = "relogio",
}) => (
  <AbsoluteFill style={{ background: "#0b0c0e" }}>
    <TransitionSeries>
      {ORDEM.flatMap((nome, k) => {
        const seq = (
          <TransitionSeries.Sequence key={`s${k}`} durationInFrames={DUR[k]}>
            <OffthreadVideo
              src={staticFile(`entrada/ep05/${nome}.mp4`)}
              startFrom={INI[k]}
              muted
              style={{ width: W, height: H, objectFit: "cover" }}
            />
          </TransitionSeries.Sequence>
        );
        if (k === ORDEM.length - 1) return [seq];
        return [
          seq,
          <TransitionSeries.Transition
            key={`t${k}`}
            presentation={presentation(transicao)}
            timing={linearTiming({ durationInFrames: T })}
          />,
        ];
      })}
    </TransitionSeries>
  </AbsoluteFill>
);
