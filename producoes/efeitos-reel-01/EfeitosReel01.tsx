import React from "react";
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { Holofote, TelaDividida } from "../../design-systems/cfdesigner/efeitos";
import { Legendas } from "../../design-systems/cfdesigner/components/Legendas";
import { ChecklistVertical } from "../../design-systems/cfdesigner/graficos/ChecklistVertical";
import { colors } from "../../design-systems/cfdesigner/tokens";
import type { Caption } from "../../tecnicas/legendas/texto";

// Material em public/entrada/efeitos-reel-01/ (não versionado): take1.mp4, take2.mp4 (30 fps), voz1.wav, voz2.wav,
// pessoa/ (recorte do take 1 a 30 fps) e as imagens do dono.
const f = (n: string) => staticFile(`entrada/efeitos-reel-01/${n}`);

const TAKE1 = 146;
const CORTE = 66; // holofote → tela dividida
const TAKE2 = 214;
export const EFEITOS_REEL_01_FRAMES = TAKE1 + TAKE2;

const falas = (lista: [string, number, number][]): Caption[] =>
  lista.map(([text, startMs, endMs]) => ({ text: ` ${text}`, startMs, endMs, timestampMs: null, confidence: null }));

const abertura = falas([["O", 380, 450], ["segredo", 450, 850], ["é", 850, 950], ["estar", 950, 1050]]);
// tempos contados a partir do corte para a tela dividida
const meio = falas([["buscando", 0, 380], ["referências,", 380, 980]]);
const lista = falas([
  ["Para", 0, 267], ["criar", 267, 533], ["um", 533, 667], ["bom", 667, 900], ["vídeo,", 900, 1400],
  ["você", 1480, 1600], ["precisa", 1600, 2000], ["de", 2000, 2100], ["três", 2100, 2400], ["coisas", 2400, 2900],
]);

export const EfeitosReel01: React.FC = () => (
  <AbsoluteFill style={{ background: colors.cinema.void }}>
    <Sequence durationInFrames={CORTE}>
      <Holofote
        video={f("take1.mp4")}
        pessoa="entrada/efeitos-reel-01/pessoa"
        quadros={68}
        entra={25}
        linhas={[[{ texto: "SEMPRE", tamanho: 140 }], [{ texto: "OBSERVANDO", tamanho: 250, cor: colors.cinema.amber }]]}
      />
      <Legendas captions={abertura} />
    </Sequence>
    <Sequence from={CORTE} durationInFrames={TAKE1 - CORTE}>
      <TelaDividida
        video={f("take1.mp4")}
        inicio={CORTE}
        sai={79}
        cartoes={[
          { src: f("alien.png"), entra: 3, foco: "50% 55%" },
          { src: f("tartaruga.png"), entra: 15, foco: "50% 35%" },
          { src: f("urso.png"), entra: 28, foco: "58% 30%" },
        ]}
        titulo={{ linha1: "alimentando a", palavra: "criatividade", entra: 38 }}
      />
      {/* legenda no vão entre os cartões e o vídeo, até o título entrar */}
      <Sequence durationInFrames={37}>
        <AbsoluteFill style={{ transform: "translateY(-30%)" }}>
          <Legendas captions={meio} />
        </AbsoluteFill>
      </Sequence>
    </Sequence>
    <Sequence from={TAKE1} durationInFrames={TAKE2}>
      <OffthreadVideo muted src={f("take2.mp4")} />
      <Sequence durationInFrames={87}>
        <Legendas captions={lista} />
      </Sequence>
      <Sequence from={87} durationInFrames={118}>
        <ChecklistVertical
          titulo="Três coisas"
          durationInFrames={118}
          esquerda={70}
          topo={1225}
          escala={0.95}
          giro={[4, 26]}
          animaCheck
          bounce
          itens={[
            { texto: "Referência", marcaEmMs: 250 },
            { texto: "Direção", marcaEmMs: 1150 },
            { texto: "Consistência", marcaEmMs: 1950 },
          ]}
        />
      </Sequence>
    </Sequence>
    <Sequence durationInFrames={TAKE1}>
      <Audio src={f("voz1.wav")} />
    </Sequence>
    <Sequence from={TAKE1}>
      <Audio src={f("voz2.wav")} />
    </Sequence>
  </AbsoluteFill>
);
