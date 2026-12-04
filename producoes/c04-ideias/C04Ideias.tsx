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

// Render 4K (ProRes): arquivos em resolução cheia (C04_1_4k.mp4, holo-a4/b4.mp4, pessoa-a4/b4). Com HQ=false usa os de 1080p (prévia leve).
const HQ = true;
const Q = HQ ? "4" : "2";
const VIDEO_BASE = HQ ? "C04_1_4k.mp4" : "C04_1.mp4";

const CORTE = 0; // o vídeo usa o bruto inteiro, do primeiro quadro até você sair de cena
const S = (t: number) => Math.round(t * 30) - CORTE; // segundo do bruto → quadro da composição
const VIDEO = 738; // o bruto inteiro (24,6 s)
const T_FECHO = S(22.4); // o fecho começa quando você levanta para sair
const FECHO = 102; // até 1,2 s depois do fim da filmagem
export const C04_FRAMES = T_FECHO + FECHO;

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

// Fecho: a logo aparece por cima da filmagem (que só escurece de leve e continua passando enquanto você sai)
// e o fundo de losangos entra em fusão por cima dela, sem tela preta no meio.
const FechoLogo: React.FC = () => {
  const fr = useCurrentFrame();
  const dim = interpolate(fr, [0, 36], [0, 0.5], clamp);
  const logo = interpolate(fr, [14, 38], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const desf = interpolate(fr, [14, 46], [18, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const fundo = interpolate(fr, [40, 66], [0, 1], clamp);
  const sai = interpolate(fr, [FECHO - 12, FECHO], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: sai, justifyContent: "center", alignItems: "center" }}>
      <AbsoluteFill style={{ background: "#000", opacity: dim }} />
      <AbsoluteFill style={{ opacity: fundo }}>
        <Sequence from={40}>
          <FundoCF variante="losangos" intensidade={0.9} foco={{ x: 0.5, y: 0.5 }} />
        </Sequence>
      </AbsoluteFill>
      <div style={{ opacity: logo, filter: `blur(${desf}px)` }}>
        <Logo layout="horizontal" finish="white" height={110} />
      </div>
    </AbsoluteFill>
  );
};

const T_TELA = S(15.4);
const T_ABERTO = S(18.1);
const T_HOLO_B = S(19.0);
const T_HOLO_C = S(14.3);
const HOLO_C = 33; // quadros do recorte C (14,3 a 15,4 s)
const HOLO_B = 106; // quadros do recorte B (até 22,5 s)

// o holofote some em fusão com a filmagem por baixo (o fundo escurecido não "estoura" de volta)
// `peito` (opcional): em % da altura, até onde o holofote vale; abaixo disso ele some em fusão e aparece a filmagem normal
// (o recorte só precisa valer do peito para cima).
const FadeFim: React.FC<{ dur: number; peito?: [number, number]; children: React.ReactNode }> = ({ dur, peito, children }) => {
  const fr = useCurrentFrame();
  const mask = peito ? `linear-gradient(180deg,#000 0%,#000 ${peito[0]}%,transparent ${peito[1]}%)` : undefined;
  return (
    <AbsoluteFill style={{ opacity: interpolate(fr, [dur - 10, dur], [1, 0], clamp), maskImage: mask, WebkitMaskImage: mask }}>
      {children}
    </AbsoluteFill>
  );
};

export const C04Ideias: React.FC = () => (
  <AbsoluteFill style={{ background: colors.cinema.void }}>
    {/* vídeo base (voz tratada à parte) */}
    <Sequence durationInFrames={VIDEO}>
      <OffthreadVideo muted src={f(VIDEO_BASE)} trimBefore={CORTE} />
    </Sequence>

    {/* B-rolls em tela cheia, no ponto da fala */}
    <Br n={4} t0={3.5} t1={5.2} />
    <Br n={1} t0={9.3} t1={10.3} />
    <Br n={2} t0={10.3} t1={11.1} />

    {/* holofote A: "boas ideias" (plano aberto) */}
    <Sequence from={S(5.4)} durationInFrames={S(7.87) - S(5.4)}>
      <Holofote
        video={f(HQ ? "holo-a4.mp4" : "holo-a.mp4")}
        pessoa={`entrada/c04/pessoa-a${Q}`}
        quadros={74}
        entra={6}
        fundoPct={36.5}
        linhas={[[{ texto: "BOAS", tamanho: 165 }], [{ texto: "IDEIAS", tamanho: 295, cor: colors.cinema.amber }]]}
      />
    </Sequence>

    {/* holofote C: "sempre observando" (close-up) */}
    <Sequence from={T_HOLO_C} durationInFrames={HOLO_C}>
      <Holofote
        video={f(HQ ? "holo-c4.mp4" : "holo-c.mp4")}
        pessoa={`entrada/c04/pessoa-c${Q}`}
        quadros={33}
        entra={4}
        fundoPct={25}
        linhas={[[{ texto: "SEMPRE", tamanho: 150 }], [{ texto: "OBSERVANDO", tamanho: 205, cor: colors.cinema.amber }]]}
      />
    </Sequence>

    {/* tela dividida: referências e criatividade (close-up) */}
    <Sequence from={T_TELA} durationInFrames={T_ABERTO - T_TELA}>
      <TelaDividida
        video={f(VIDEO_BASE)}
        inicio={Math.round(15.4 * 30)}
        cartoes={[
          { src: f("C04-BR-03.mp4"), video: true, trimBefore: 10, entra: 12, foco: "50% 60%" },
          { src: f("C04-BR-05.mp4"), video: true, trimBefore: 10, entra: 28, foco: "50% 70%" },
        ]}
        titulo={{ linha1: "alimentando a", palavra: "criatividade", entra: 43 }}
      />
    </Sequence>

    {/* holofote B: "repertório" (plano aberto) */}
    <Sequence from={T_HOLO_B} durationInFrames={HOLO_B}>
      <FadeFim dur={HOLO_B} peito={[50, 58]}>
      <Holofote
        video={f(HQ ? "holo-b4.mp4" : "holo-b.mp4")}
        pessoa={`entrada/c04/pessoa-b${Q}`}
        quadros={105}
        entra={6}
        fundoPct={31}
        linhas={[[{ texto: "QUANTO MAIS", tamanho: 142 }], [{ texto: "REPERTÓRIO", tamanho: 224, cor: colors.cinema.amber }]]}
      />
      </FadeFim>
    </Sequence>

    {/* legenda viva em toda a fala; no vão da tela dividida até o título entrar */}
    <Leg de={0} ate={T_TELA} />
    <Leg de={T_TELA} ate={T_TELA + 43} sobe />
    <Leg de={T_ABERTO} ate={T_FECHO} />

    <Sequence from={T_FECHO} durationInFrames={FECHO}>
      <FechoLogo />
    </Sequence>

    <Sequence durationInFrames={VIDEO}>
      <Audio src={f("voz.wav")} />
    </Sequence>
  </AbsoluteFill>
);
