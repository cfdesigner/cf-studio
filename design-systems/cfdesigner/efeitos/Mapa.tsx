import React from "react";
import { AbsoluteFill, Easing, OffthreadVideo, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";
import { FundoCF } from "../fundos";
import { TituloScript } from "../components/TituloScript";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const W = 920;
const H = 1240;

export type MapaProps = {
  /** Vídeo da pessoa, 9:16. O áudio é do chamador. */
  video: string;
  /** Caminhos SVG do mapa (ver producoes/efeitos-mapa/gerar-mapa.py). */
  dados: { sc: string; pr: string; rs: string; municipios: string; floripa: string; pino: number[]; centro: number[] };
  titulo: { linha1: string; palavra: string };
  /** Nome do estado: título do cartão e, depois, complemento sob a cidade. */
  estado: string;
  cidade: string;
  /** Quadro em que a cena do mapa entra. */
  entra?: number;
  /** Quadro em que começa o zoom na cidade. */
  aproxima?: number;
  /** Quadro em que volta para a pessoa. */
  sai: number;
};

/**
 * Cena de mapa real com zoom do estado até a cidade, sobre a fala. Aprovada pelo dono em 05/12/2026.
 * Os nomes de `dados` (sc, floripa) são os do exemplo: sc = estado em destaque, pr e rs = vizinhos,
 * floripa = cidade. Base 1080x1920.
 */
export const Mapa: React.FC<MapaProps> = ({ video, dados, titulo, estado, cidade: nomeCidade, entra = 12, aproxima = 94, sai }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mola = (em: number, d = 11) => spring({ frame: fr - em, fps, config: { damping: d, stiffness: 160, mass: 0.8 } });
  const cena = fr >= entra && fr < sai + 6;
  const some = interpolate(fr, [sai, sai + 6], [1, 0], clamp);
  // câmera: região, depois o estado, depois a cidade
  const passo = (v: number[]) => interpolate(fr, [entra, entra + 33, aproxima - 14, aproxima, aproxima + 34], v, { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const z = passo([0.26, 0.46, 0.46, 0.46, 1.7]);
  const cx = passo([dados.centro[0], dados.centro[0], dados.centro[0], dados.centro[0], dados.pino[0]]);
  const cy = passo([dados.centro[1] + 220, dados.centro[1], dados.centro[1], dados.centro[1], dados.pino[1]]);
  const cidade = fr >= aproxima + 27 ? mola(aproxima + 27) : 0;
  const t = (fr / fps) * Math.PI * 2;
  const wx = 4 * (0.7 * Math.sin(t * 0.3) + 0.3 * Math.sin(t * 0.55));
  const wy = 4 * (0.7 * Math.sin(t * 0.37 + 1) + 0.3 * Math.sin(t * 0.5));
  const linha = { vectorEffect: "non-scaling-stroke" as const };
  return (
    <AbsoluteFill>
      <OffthreadVideo muted src={video} />
      {cena ? (
        <AbsoluteFill style={{ background: c.void, opacity: interpolate(fr, [entra, entra + 5], [0, 1], clamp) * some }}>
          <FundoCF variante="grade" intensidade={1.8} />
          {/* título como na tela dividida: a linha de cima primeiro, depois a de baixo letra por letra, subindo */}
          {fr >= (entra + 5) ? (
            <div style={{ position: "absolute", top: 135, width: 1080, display: "flex", justifyContent: "center", textAlign: "center", opacity: interpolate(fr - (entra + 5), [0, 4], [0, 1], clamp), transform: `translate(${wx}px, ${wy}px) scale(${0.65 + 0.35 * mola((entra + 5))})` }}>
              <TituloScript
                linha1={titulo.linha1}
                palavra={titulo.palavra}
                tamanho={132}
                estiloLetra={(i) => {
                  const de = entra + 13 + i * 0.03 * fps;
                  const q = interpolate(fr, [de, de + 0.15 * fps], [0, 1], clamp);
                  return { position: "relative", top: (1 - q) * (1 - q) * 28, opacity: q };
                }}
                tracoProgresso={interpolate(fr, [entra + 13, entra + 13 + titulo.palavra.length * 0.03 * fps + 0.15 * fps], [0, 1], clamp)}
              />
            </div>
          ) : null}
          <div style={{ position: "absolute", left: 80, top: 540, width: W, height: H, overflow: "hidden", borderRadius: 32, border: `3px solid ${c.amber}`, boxSizing: "border-box", background: "#101216", boxShadow: "0 50px 90px -30px rgba(0,0,0,.8)", transform: `translate(${wx}px, ${wy}px) scale(${0.6 + 0.4 * mola(entra)})` }}>
            <svg width={W} height={H} style={{ position: "absolute", left: -3, top: -3 }}>
              <g transform={`translate(${W / 2} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`}>
                <path d={dados.pr + dados.rs} fill="#1d2026" stroke="rgba(238,242,245,.22)" strokeWidth={2} {...linha} />
                <path d={dados.sc} fill="#3a2f18" />
                <path d={dados.municipios} fill="none" stroke="rgba(217,164,65,.22)" strokeWidth={1} {...linha} />
                <path d={dados.sc} fill="none" stroke={c.amber} strokeWidth={4} {...linha} />
                <path d={dados.floripa} fill={c.amber} opacity={interpolate(fr, [aproxima - 4, aproxima + 10], [0, 1], clamp)} />
              </g>
              {cidade > 0 ? (
                <g transform={`translate(${W / 2 + (dados.pino[0] - cx) * z} ${H / 2 + (dados.pino[1] - cy) * z})`}>
                  <rect x={-17} y={-17} width={34} height={34} fill="#fff" stroke={c.void} strokeWidth={4} transform={`scale(${cidade}) rotate(45)`} />
                </g>
              ) : null}
            </svg>
            {/* nome do estado, depois o da cidade com o complemento em outra linha */}
            <div style={{ position: "absolute", left: 50, top: 48, color: c.ink }}>
              <div style={{ fontFamily: fontFamilies.display, textTransform: "uppercase", fontSize: 128, lineHeight: 0.86, color: cidade > 0 ? c.amber : c.ink, transformOrigin: "left top", transform: cidade > 0 ? `scale(${0.6 + 0.4 * cidade})` : undefined }}>{cidade > 0 ? nomeCidade : estado}</div>
              {cidade > 0 ? <div style={{ fontFamily: fontFamilies.heading, fontWeight: 600, fontSize: 56, lineHeight: 1, marginTop: 8 }}>{estado}</div> : null}
            </div>
          </div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
