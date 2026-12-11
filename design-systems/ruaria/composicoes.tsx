import React from "react";
import { Still } from "remotion";
import { QuadroEtapa1 } from "./components";

/** Composições de referência da Ruaria. */
export const RuariaComposicoes: React.FC = () => (
  <>
    <Still id="Ruaria-Etapa1" component={QuadroEtapa1} width={1900} height={1100} />
  </>
);
