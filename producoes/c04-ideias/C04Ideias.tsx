import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Holofote, TelaDividida } from "../../design-systems/cfdesigner/efeitos";
import { Legendas } from "../../design-systems/cfdesigner/components/Legendas";
import { FechoSimples } from "../../design-systems/cfdesigner/graficos/FechoSimples";
import { colors } from "../../design-systems/cfdesigner/tokens";
import type { Caption } from "../../tecnicas/legendas/texto";
import captionsJson from "./legendas.json";

// Material em public/entrada/c04/ (não versionado): C04_1.mp4 (30 fps), C04-BR-0N.mp4, voz.wav (−14 LUFS),
// pessoa-a/ e pessoa-b/ (recortes a 30 fps), br3.png e br5.png (cartões).
const f = (n: string) => staticFile(`entrada/c04/${n}`);
const captions = captionsJson as Caption[];

const CORTE = 62; // quadros cortados do começo do bruto (2,07 s)
const S = (t: number) => Math.round(t * 30) - CORTE; // segundo do bruto → quadro da composição
const CORPO = S(22.5); // 613
const FECHO = 45;
export const C04_FRAMES = CORPO + FECHO;

// legenda viva num trecho (tempos das palavras deslocados para o início da Sequence)
const Leg: React.FC<{ de: number; ate: number; sobe?: boolean }> = ({ de, ate, sobe }) => {
  const off = (de / 30) * 1000;
  const cs = captions
    .filter((c) => c.endMs > off && c.startMs < (ate / 30) * 1000)
    .map((c) => ({ ...c, startMs: c.startMs - off, endMs: c.endMs - off }));
  return (
    <Sequence from={de} durationInFrames={ate - de}>
      <AbsoluteFill style={sobe ? { transform: "translateY(-30%)" } : undefined}>
        <Legendas captions={cs} />
      </AbsoluteFill>
    </Sequence>
  );
};

const Br: React.FC<{ n: number; t0: number; t1: number; pula?: number }> = ({ n, t0, t1, pula = 8 }) => (
  <Sequence from={S(t0)} durationInFrames={S(t1) - S(t0)}>
    <OffthreadVideo muted src={f(`C04-BR-0${n}.mp4`)} trimBefore={pula} />
  </Sequence>
);

const T_TELA = S(15.4);
const T_ABERTO = S(18.1);
const T_HOLO_B = S(19.0);

export const C04Ideias: React.FC = () => (
  <AbsoluteFill style={{ background: colors.cinema.void }}>
    {/* vídeo base (voz tratada à parte) */}
    <Sequence durationInFrames={CORPO}>
      <OffthreadVideo muted src={f("C04_1.mp4")} trimBefore={CORTE} />
    </Sequence>

    {/* B-rolls em tela cheia, no ponto da fala */}
    <Br n={4} t0={3.5} t1={5.2} />
    <Br n={1} t0={9.3} t1={10.3} />
    <Br n={2} t0={10.3} t1={11.1} />

    {/* holofote A: "boas ideias" (plano aberto) */}
    <Sequence from={S(5.4)} durationInFrames={S(7.87) - S(5.4)}>
      <Holofote
        video={f("C04_1.mp4")}
        pessoa="entrada/c04/pessoa-a"
        quadros={74}
        entra={6}
        linhas={[[{ texto: "BOAS", tamanho: 140 }], [{ texto: "IDEIAS", tamanho: 250, cor: colors.cinema.amber }]]}
      />
    </Sequence>

    {/* tela dividida: referências e criatividade (close-up) */}
    <Sequence from={T_TELA} durationInFrames={T_ABERTO - T_TELA}>
      <TelaDividida
        video={f("C04_1.mp4")}
        inicio={Math.round(15.4 * 30)}
        cartoes={[
          { src: f("br3.png"), entra: 12, foco: "50% 60%" },
          { src: f("br5.png"), entra: 28, foco: "50% 70%" },
        ]}
        titulo={{ linha1: "alimentando a", palavra: "criatividade", entra: 43 }}
      />
    </Sequence>

    {/* holofote B: "repertório" (plano aberto) */}
    <Sequence from={T_HOLO_B} durationInFrames={CORPO - T_HOLO_B}>
      <Holofote
        video={f("C04_1.mp4")}
        pessoa="entrada/c04/pessoa-b"
        quadros={105}
        entra={6}
        linhas={[[{ texto: "QUANTO MAIS", tamanho: 120 }], [{ texto: "REPERTÓRIO", tamanho: 190, cor: colors.cinema.amber }]]}
      />
    </Sequence>

    {/* legenda viva em toda a fala; no vão da tela dividida até o título entrar */}
    <Leg de={0} ate={T_TELA} />
    <Leg de={T_TELA} ate={T_TELA + 43} sobe />
    <Leg de={T_ABERTO} ate={CORPO} />

    <Sequence from={CORPO} durationInFrames={FECHO}>
      <FechoSimples durationInFrames={FECHO} />
    </Sequence>

    <Sequence durationInFrames={CORPO}>
      <Audio src={f("voz.wav")} />
    </Sequence>
  </AbsoluteFill>
);
