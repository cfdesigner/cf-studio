// Ponto de entrada isolado das animações de apoio: npx remotion render producoes/eletroposto-celesc/animacoes/entrada.tsx <id> out/x.webm
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { ANIMACOES, framesDe } from "./Animacoes";

const Previa: React.FC<{ C: React.FC }> = ({ C }) => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 45%, #1b3a2a 0%, #0b1a14 70%)" }}>
    <C />
  </AbsoluteFill>
);
const Raiz: React.FC = () => (
  <>
    {ANIMACOES.map((a) => (
      <React.Fragment key={a.id}>
        <Composition id={a.id} component={a.comp} durationInFrames={framesDe(a.seg)} fps={30} width={1920} height={1080} />
        <Composition id={`${a.id}Previa`} component={() => <Previa C={a.comp} />} durationInFrames={framesDe(a.seg)} fps={30} width={1920} height={1080} />
      </React.Fragment>
    ))}
  </>
);
registerRoot(Raiz);
