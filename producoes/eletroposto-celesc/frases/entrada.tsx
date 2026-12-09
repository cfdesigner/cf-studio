// Ponto de entrada isolado das frases de efeito: npx remotion render producoes/eletroposto-celesc/frases/entrada.tsx EletropostoFrases<Id> out/x.mov
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { BLOCOS, BlocoFrases, framesBloco } from "./Frases";

const Raiz: React.FC = () => (
  <>
    {BLOCOS.map((b) => (
      <React.Fragment key={b.id}>
        <Composition id={`EletropostoFrases${b.id}`} component={() => <BlocoFrases b={b} />} durationInFrames={framesBloco(b)} fps={30} width={1920} height={1080} />
        <Composition id={`EletropostoFrases${b.id}Previa`} component={() => (
          <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 45%, #1b3a2a 0%, #0b1a14 70%)" }}><BlocoFrases b={b} /></AbsoluteFill>
        )} durationInFrames={framesBloco(b)} fps={30} width={1920} height={1080} />
      </React.Fragment>
    ))}
  </>
);
registerRoot(Raiz);
