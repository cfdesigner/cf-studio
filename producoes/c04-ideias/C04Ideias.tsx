import React from "react";
import { AbsoluteFill, Easing, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { Holofote, TelaDividida } from "../../design-systems/cfdesigner/efeitos";
import { Legendas } from "../../design-systems/cfdesigner/components/Legendas";
import { Logo } from "../../design-systems/cfdesigner/components/Logo";
import { FundoCF } from "../../design-systems/cfdesigner/fundos/FundoCF";
import { colors } from "../../design-systems/cfdesigner/tokens";
import type { Caption } from "../../tecnicas/legendas/texto";
import captionsJson from "./legendas.json";

// Material em public/entrada/c04/ (não versionado): C04_1.mp4 (30 fps), C04-BR-0N.mp4, voz.wav (−14 LUFS),
// holo-a.mp4 e holo-b.mp4 (os MESMOS quadros dos recortes pessoa-a2/ e pessoa-b2/, senão fundo e pessoa ficam dessincronizados),
// (recortes a 30 fps), br3.png e br5.png (cartões).
const f = (n: string) => staticFile(`entrada/c04/${n}`);
const captions = captionsJson as Caption[];

const CORTE = 62; // quadros cortados do começo do bruto (2,07 s)
const S = (t: number) => Math.round(t * 30) - CORTE; // segundo do bruto → quadro da composição
const CORPO = S(22.5); // 613
const FECHO = 114; // escurece (14 quadros no fim do corpo) → logo → fundo de losangos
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

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Fecho: a tela escurece, a logo surge do desfoque e só depois o fundo de losangos aparece atrás dela.
const FechoLogo: React.FC = () => {
  const fr = useCurrentFrame();
  const logo = interpolate(fr, [8, 26], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const desf = interpolate(fr, [8, 34], [18, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const fundo = interpolate(fr, [44, 70], [0, 1], clamp);
  const sai = interpolate(fr, [FECHO - 12, FECHO], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#000", opacity: sai, justifyContent: "center", alignItems: "center" }}>
      <AbsoluteFill style={{ opacity: fundo }}>
        <Sequence from={44}>
          <FundoCF variante="losangos" intensidade={0.9} foco={{ x: 0.5, y: 0.5 }} />
        </Sequence>
      </AbsoluteFill>
      <div style={{ opacity: logo, filter: `blur(${desf}px)` }}>
        <Logo layout="horizontal" finish="white" height={110} />
      </div>
    </AbsoluteFill>
  );
};

const EscureceFim: React.FC = () => {
  const fr = useCurrentFrame();
  return <AbsoluteFill style={{ background: "#000", opacity: interpolate(fr, [0, 13], [0, 1], clamp) }} />;
};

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
        video={f("holo-a.mp4")}
        pessoa="entrada/c04/pessoa-a2"
        quadros={74}
        entra={6}
        fundoPct={36.5}
        linhas={[[{ texto: "BOAS", tamanho: 165 }], [{ texto: "IDEIAS", tamanho: 295, cor: colors.cinema.amber }]]}
      />
    </Sequence>

    {/* tela dividida: referências e criatividade (close-up) */}
    <Sequence from={T_TELA} durationInFrames={T_ABERTO - T_TELA}>
      <TelaDividida
        video={f("C04_1.mp4")}
        inicio={Math.round(15.4 * 30)}
        cartoes={[
          { src: f("C04-BR-03.mp4"), video: true, trimBefore: 10, entra: 12, foco: "50% 60%" },
          { src: f("C04-BR-05.mp4"), video: true, trimBefore: 10, entra: 28, foco: "50% 70%" },
        ]}
        titulo={{ linha1: "alimentando a", palavra: "criatividade", entra: 43 }}
      />
    </Sequence>

    {/* holofote B: "repertório" (plano aberto) */}
    <Sequence from={T_HOLO_B} durationInFrames={CORPO - T_HOLO_B}>
      <Holofote
        video={f("holo-b.mp4")}
        pessoa="entrada/c04/pessoa-b2"
        quadros={105}
        entra={6}
        fundoPct={31}
        linhas={[[{ texto: "QUANTO MAIS", tamanho: 142 }], [{ texto: "REPERTÓRIO", tamanho: 224, cor: colors.cinema.amber }]]}
      />
    </Sequence>

    {/* legenda viva em toda a fala; no vão da tela dividida até o título entrar */}
    <Leg de={0} ate={T_TELA} />
    <Leg de={T_TELA} ate={T_TELA + 43} sobe />
    <Leg de={T_ABERTO} ate={CORPO} />

    {/* a tela escurece nos últimos 14 quadros do corpo */}
    <Sequence from={CORPO - 14} durationInFrames={14}>
      <EscureceFim />
    </Sequence>
    <Sequence from={CORPO} durationInFrames={FECHO}>
      <FechoLogo />
    </Sequence>

    <Sequence durationInFrames={CORPO}>
      <Audio src={f("voz.wav")} />
    </Sequence>
  </AbsoluteFill>
);
