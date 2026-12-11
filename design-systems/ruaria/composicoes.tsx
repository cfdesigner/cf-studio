import React from "react";
import { Composition, Still } from "remotion";
import { QuadroEtapa1 } from "./components";
import { ETAPA2_FRAMES, TesteEtapa2 } from "./components/TesteEtapa2";

/** Composições de referência da Ruaria. */
export const RuariaComposicoes: React.FC = () => (
  <>
    <Still id="Ruaria-Etapa1" component={QuadroEtapa1} width={1900} height={1100} />
    <Composition id="Ruaria-Etapa2-Teste" component={TesteEtapa2} durationInFrames={ETAPA2_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
