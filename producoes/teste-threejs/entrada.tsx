import React from "react";
import { Composition, registerRoot } from "remotion";
import { TESTE_THREE_FRAMES, TesteThree } from "./TesteThree";

/** Entrada isolada: renderiza o teste sem depender das outras produções. */
const Raiz: React.FC = () => (
  <Composition id="TesteThree" component={TesteThree} durationInFrames={TESTE_THREE_FRAMES} fps={30} width={1080} height={1920} />
);

registerRoot(Raiz);
