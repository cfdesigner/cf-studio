import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, spring, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TituloScript } from "../components/TituloScript";
import { FundoCF, type VarianteFundo } from "../fundos/FundoCF";
import { colors } from "../tokens";

export type CartaoImagem = {
  /** URL ou staticFile da imagem (ou do vídeo, com `video`). */
  src: string;
  /** Se verdadeiro, `src` é um vídeo: toca mudo, a partir do quadro em que o cartão entra. */
  video?: boolean;
  /** Quadro do vídeo em que começa a tocar (só com `video`; padrão 0). */
  trimBefore?: number;
  /** Quadro (dentro da Sequence) em que o cartão aparece, em corte seco. */
  entra: number;
  /** Enquadramento (object-position), ex.: "50% 35%". */
  foco?: string;
};

export type TelaDivididaProps = {
  video: string;
  /** Quadro do vídeo em que a cena começa. */
  inicio?: number;
  /** De 1 a 3 imagens. */
  cartoes: CartaoImagem[];
  titulo?: { linha1: string; palavra: string; entra: number };
  /** Quanto subir o vídeo dentro da moldura, em px (1080x1920). Ajuste para o rosto ficar inteiro. */
  sobeVideo?: number;
  fundo?: VarianteFundo;
  /** Quadro (dentro da Sequence) em que cartões e título terminam de sumir. Padrão: o fim da cena. */
  sai?: number;
  /** Amplitude do wiggle de posição, em px na base 1080 (padrão 4; 0 desliga). */
  wiggle?: number;
};

/** Cartões de vidro e título em cima, pessoa embaixo. Composição 1080x1920. Aprovada pelo dono em 04/12/2026. */
export const TelaDividida: React.FC<TelaDivididaProps> = ({
  video,
  inicio = 0,
  cartoes,
  titulo,
  sobeVideo = 300,
  fundo = "losangos",
  sai,
  wiggle = 4,
}) => {
  const f = useCurrentFrame();
  const { width, fps, durationInFrames } = useVideoConfig();
  // entra em mola; sai em 0,2 s com um quique; entre os dois, treme de leve na posição
  const SAIDA = Math.round(0.2 * fps);
  const fSai = (sai ?? durationInFrames - 1) - SAIDA;
  const movimento = (entra: number, fase: number) => {
    const mola = spring({ frame: f - entra, fps, config: { damping: 11, stiffness: 170, mass: 0.8 } });
    const fora = f - fSai;
    const escala = fora < 0 ? 0.65 + 0.35 * mola : interpolate(fora, [0, SAIDA / 2, SAIDA], [1, 1.07, 0.65], { extrapolateRight: "clamp" });
    const opacity =
      interpolate(f - entra, [0, 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) *
      interpolate(fora, [SAIDA / 2, SAIDA], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const t = (f / fps) * Math.PI * 2;
    const x = wiggle * (0.7 * Math.sin(t * 0.3 + fase) + 0.3 * Math.sin(t * 0.55 + fase * 2));
    const y = wiggle * (0.7 * Math.sin(t * 0.37 + fase * 3) + 0.3 * Math.sin(t * 0.5 + fase));
    return { opacity, escala, mover: `translate(${x}px, ${y}px) scale(${escala})` };
  };
  const n = Math.min(cartoes.length, 3);
  const x0 = 540 - (n * 320 + (n - 1) * 24) / 2;
  return (
    <AbsoluteFill style={{ background: colors.cinema.void }}>
      <FundoCF variante={fundo} foco={{ x: 0.5, y: 0.25 }} />
      <div style={{ position: "absolute", width: 1080, height: 1920, transform: `scale(${width / 1080})`, transformOrigin: "0 0" }}>
        {cartoes.slice(0, 3).map((cartao, i) => {
          if (f < cartao.entra) return null;
          const lado = i - (n - 1) / 2;
          const m = movimento(cartao.entra, i * 2.1);
          return (
            <div
              key={cartao.src}
              style={{
                position: "absolute",
                left: x0 + i * 344,
                top: lado === 0 ? 210 : 250,
                width: 320,
                height: 480,
                padding: 10,
                borderRadius: 26,
                background: "linear-gradient(135deg,rgba(11,12,14,.62),rgba(217,164,65,.26))",
                border: "2px solid rgba(217,164,65,.6)",
                boxShadow: "0 30px 50px -20px rgba(0,0,0,.8)",
                opacity: m.opacity,
                transform: `${m.mover} perspective(1400px) rotateY(${-Math.sign(lado) * 14}deg)`,
              }}
            >
              {cartao.video ? (
                <Sequence from={cartao.entra} layout="none">
                  <OffthreadVideo
                    muted
                    src={cartao.src}
                    trimBefore={cartao.trimBefore ?? 0}
                    style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: cartao.foco ?? "center", borderRadius: 18 }}
                  />
                </Sequence>
              ) : (
                <Img
                  src={cartao.src}
                  style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: cartao.foco ?? "center", borderRadius: 18 }}
                />
              )}
            </div>
          );
        })}
        {titulo && f >= titulo.entra ? (() => {
          // "linha1" entra com o bounce; a palavra forte surge letra por letra, subindo de leve
          const m = movimento(titulo.entra, 5);
          const inicioPalavra = titulo.entra + 3;
          const passo = 0.03 * fps; // intervalo entre letras
          const dur = 0.15 * fps; // subida de cada letra
          const p = (de: number, ate: number) =>
            interpolate(f, [de, ate], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div style={{ position: "absolute", top: 770, width: "100%", display: "flex", justifyContent: "center", textAlign: "center", opacity: m.opacity, transform: m.mover }}>
              <TituloScript
                linha1={titulo.linha1}
                palavra={titulo.palavra}
                tamanho={100}
                estiloLetra={(i) => {
                  const q = p(inicioPalavra + i * passo, inicioPalavra + i * passo + dur);
                  return { position: "relative", top: (1 - q) * (1 - q) * 28, opacity: q };
                }}
                tracoProgresso={p(inicioPalavra, inicioPalavra + titulo.palavra.length * passo + dur)}
              />
            </div>
          );
        })() : null}
        <div
          style={{
            position: "absolute",
            left: 40,
            top: 1040,
            width: 1000,
            height: 840,
            borderRadius: 44,
            overflow: "hidden",
            border: "2px solid rgba(217,164,65,.6)",
          }}
        >
          <OffthreadVideo muted src={video} trimBefore={inicio} style={{ position: "absolute", width: 1000, top: -sobeVideo }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
