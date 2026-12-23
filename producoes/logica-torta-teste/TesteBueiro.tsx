// Teste de estilo (Short 3D Lógica Torta: cores vivas, legendas e transições do CFDesigner): a abertura do vídeo do bueiro, com a narração original.
import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Legendas } from "../../design-systems/cfdesigner/components/Legendas";
import { VarreduraAmbar } from "../../design-systems/cfdesigner/efeitos/Transicoes";
import { c } from "./motor";
import { Rua, Sala } from "./cenas";
import fala from "./fala.json";

export const TESTE_BUEIRO_FRAMES = 372;
const CORTE = 183; // "Essa dúvida..."

const Palco: React.FC<{ Cena: React.FC<{ frame: number }> }> = ({ Cena }) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  return (
    <AbsoluteFill>
      <ThreeCanvas
        width={width}
        height={height}
        shadows="percentage"
        gl={{ antialias: true }}
        camera={{ fov: 42, near: 0.1, far: 80 }}
      >
        <Cena frame={frame} />
      </ThreeCanvas>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(11,12,14,0) 68%, rgba(11,12,14,.3) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};

export const TesteBueiro: React.FC = () => (
  <AbsoluteFill style={{ background: c.void }}>
    <Sequence durationInFrames={CORTE + 20}>
      <Palco Cena={Rua} />
    </Sequence>
    <Sequence from={CORTE}>
      <VarreduraAmbar>
        <Palco Cena={Sala} />
      </VarreduraAmbar>
    </Sequence>
    <Legendas captions={fala} />
    <Html5Audio src={staticFile("entrada/bueiro/voz.wav")} />
  </AbsoluteFill>
);
