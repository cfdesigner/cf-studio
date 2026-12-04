import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, useCurrentFrame, useVideoConfig } from "remotion";
import { TituloScript } from "../components/TituloScript";
import { FundoCF, type VarianteFundo } from "../fundos/FundoCF";
import { colors } from "../tokens";

export type CartaoImagem = {
  /** URL ou staticFile da imagem. */
  src: string;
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
};

/** Cartões de vidro e título em cima, pessoa embaixo. Composição 1080x1920. Aprovada pelo dono em 04/12/2026. */
export const TelaDividida: React.FC<TelaDivididaProps> = ({
  video,
  inicio = 0,
  cartoes,
  titulo,
  sobeVideo = 300,
  fundo = "losangos",
}) => {
  const f = useCurrentFrame();
  const { width } = useVideoConfig();
  const n = Math.min(cartoes.length, 3);
  const x0 = 540 - (n * 320 + (n - 1) * 24) / 2;
  return (
    <AbsoluteFill style={{ background: colors.cinema.void }}>
      <FundoCF variante={fundo} foco={{ x: 0.5, y: 0.25 }} />
      <div style={{ position: "absolute", width: 1080, height: 1920, transform: `scale(${width / 1080})`, transformOrigin: "0 0" }}>
        {cartoes.slice(0, 3).map((cartao, i) => {
          if (f < cartao.entra) return null;
          const lado = i - (n - 1) / 2;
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
                transform: `perspective(1400px) rotateY(${-Math.sign(lado) * 14}deg)`,
              }}
            >
              <Img
                src={cartao.src}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: cartao.foco ?? "center", borderRadius: 18 }}
              />
            </div>
          );
        })}
        {titulo && f >= titulo.entra ? (
          <div style={{ position: "absolute", top: 770, width: "100%", display: "flex", justifyContent: "center", textAlign: "center" }}>
            <TituloScript linha1={titulo.linha1} palavra={titulo.palavra} tamanho={100} />
          </div>
        ) : null}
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
