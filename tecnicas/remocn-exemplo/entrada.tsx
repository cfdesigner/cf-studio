// Exemplo neutro (sem marca) de 3 componentes do remocn, só para ver o que a skill produz.
// Render isolado: npx remotion render tecnicas/remocn-exemplo/entrada.tsx RemocnExemplo out/remocn-exemplo.mp4
import { AbsoluteFill, Composition, Series, registerRoot } from "remotion";
import { loadFont } from "@remotion/google-fonts/Geist";
import { KineticCenterBuild } from "@/components/remocn/kinetic-center-build";
import { StatSequence } from "@/components/remocn/stat-sequence";
import { ImpactShake } from "@/components/remocn/impact-shake";

const { fontFamily: geist } = loadFont("normal", { weights: ["600"] });

const Fundo: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ background: "#0b0b0d", ["--font-geist-sans" as string]: geist }}>{children}</AbsoluteFill>
);

const Cena1 = () => (
  <Fundo>
    <KineticCenterBuild text="Vídeo vira cinema" entryOffset={88} color="#f4f1ea" fontSize={96} />
  </Fundo>
);
const Cena2 = () => (
  <StatSequence
    name="cf studio"
    eyebrow="em números"
    beat={26}
    stats={[
      { value: "935", unit: "", label: "componentes" },
      { value: "60", unit: "fps", label: "suave" },
      { value: "100", unit: "%", label: "Remotion" },
    ]}
  />
);
const Cena3 = () => <ImpactShake text="NO AR" intensity={1.2} />;

export const Exemplo: React.FC = () => (
  <Series>
    <Series.Sequence durationInFrames={150}><Cena1 /></Series.Sequence>
    <Series.Sequence durationInFrames={300}><Cena2 /></Series.Sequence>
    <Series.Sequence durationInFrames={90}><Cena3 /></Series.Sequence>
  </Series>
);

const Raiz: React.FC = () => (
  <Composition id="RemocnExemplo" component={Exemplo} durationInFrames={540} fps={60} width={1280} height={720} />
);
registerRoot(Raiz);
