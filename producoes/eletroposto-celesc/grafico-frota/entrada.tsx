// Ponto de entrada só com o gráfico da frota, para renderizar isolado:
// npx remotion still producoes/eletroposto-celesc/grafico-frota/entrada.tsx EletropostoGraficoFrota out/x.png --frame=N
import React from "react";
import { Composition, registerRoot } from "remotion";
import { GRAFICO_FROTA_FRAMES, GraficoFrota, GraficoFrotaAlpha } from "./GraficoFrota";

const Raiz: React.FC = () => (
  <>
    <Composition id="EletropostoGraficoFrota" component={GraficoFrota} durationInFrames={GRAFICO_FROTA_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="EletropostoGraficoFrotaAlpha" component={GraficoFrotaAlpha} durationInFrames={GRAFICO_FROTA_FRAMES} fps={30} width={1920} height={1080} />
  </>
);
registerRoot(Raiz);
