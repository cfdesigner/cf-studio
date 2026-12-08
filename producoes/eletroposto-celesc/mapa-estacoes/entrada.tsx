// Ponto de entrada isolado: npx remotion still producoes/eletroposto-celesc/mapa-estacoes/entrada.tsx EletropostoMapaPrevia out/x.png --frame=N
import React from "react";
import { Composition, registerRoot } from "remotion";
import { MAPA_ESTACOES_FRAMES, MapaEstacoes, MapaEstacoesPrevia } from "./MapaEstacoes";

const Raiz: React.FC = () => (
  <>
    <Composition id="EletropostoMapaEstacoes" component={MapaEstacoes} durationInFrames={MAPA_ESTACOES_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="EletropostoMapaPrevia" component={MapaEstacoesPrevia} durationInFrames={MAPA_ESTACOES_FRAMES} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Raiz);
