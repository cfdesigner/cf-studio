// Entrada própria: renderiza este teste sem depender dos arquivos de mídia das outras produções.
// npx remotion render producoes/logica-torta-teste/entrada.tsx LogicaTortaTesteBueiro out/teste.mp4 --gl=angle
import { Composition, registerRoot } from "remotion";
import { TESTE_BUEIRO_FRAMES, TesteBueiro } from "./TesteBueiro";

registerRoot(() => (
  <Composition
    id="LogicaTortaTesteBueiro"
    component={TesteBueiro}
    durationInFrames={TESTE_BUEIRO_FRAMES}
    fps={30}
    width={1080}
    height={1920}
  />
));
