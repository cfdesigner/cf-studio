import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { colors, typography } from "../tokens";
import { curvas, duracoes } from "../movimento";
import { Pincelada } from "../efeitos/Pincel";
import "../fonts";

export type Camada = { x: number; y: number; w: number; h: number }; // posição da foto na tela (px de 1080×1920)

/**
 * Palavra gigante com a foto dentro das letras, pincelada vermelha atrás e, se houver recorte da pessoa,
 * a pessoa por cima das letras (referência do dono, 11/12/2026). Foto e recorte compartilham a mesma camada.
 */
export const TituloFoto: React.FC<{ palavra: string; foto: string; recorte?: string; camada: Camada; tamanho: number; baseline: number; rotulo: string; sub: string }> = ({ palavra, foto, recorte, camada, tamanho, baseline, rotulo, sub }) => {
  const f = useCurrentFrame();
  const abre = interpolate(f, [4, 4 + duracoes.letras], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: curvas.entrada });
  const pincel = interpolate(f, [0, duracoes.pincelada], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: curvas.pincel });
  const pessoa = interpolate(f, [12, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: curvas.entrada });
  const textoIn = interpolate(f, [18, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: curvas.entrada });
  const push = 1 + 0.06 * (f / 90);
  const cx = camada.x + camada.w / 2;
  const cy = camada.y + camada.h / 2;
  const filtro = "grayscale(1) contrast(1.3) brightness(0.8)";
  const meio = baseline - tamanho * 0.36;
  return (
    <>
      <Pincelada progresso={pincel} y={meio + 60} espessura={tamanho * 0.62} inclinacao={-9} />
      <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <mask id={`m-${palavra}`}>
            <g style={{ clipPath: undefined }}>
              <rect x={0} y={0} width={1080 * abre} height={1920} fill="black" />
              <text x={540} y={baseline} textAnchor="middle" fontFamily={typography.titulo} fontSize={tamanho} letterSpacing={2} fill="white" style={{ textTransform: "uppercase" }}>{palavra.toUpperCase()}</text>
            </g>
          </mask>
          <clipPath id={`c-${palavra}`}>
            <rect x={0} y={0} width={1080 * abre} height={1920} />
          </clipPath>
        </defs>
        <g clipPath={`url(#c-${palavra})`}>
          <g transform={`translate(${cx} ${cy}) scale(${push}) translate(${-cx} ${-cy})`}>
            <g mask={`url(#m-${palavra})`}>
              <image href={foto} x={camada.x} y={camada.y} width={camada.w} height={camada.h} preserveAspectRatio="none" style={{ filter: filtro }} />
            </g>
            {recorte && (
              <image href={recorte} x={camada.x} y={camada.y} width={camada.w} height={camada.h} preserveAspectRatio="none" opacity={pessoa} style={{ filter: filtro }} transform={`translate(0 ${(1 - pessoa) * 30})`} />
            )}
          </g>
        </g>
      </svg>
      <div style={{ position: "absolute", left: 72, bottom: 190, opacity: textoIn, transform: `translateY(${(1 - textoIn) * 18}px)` }}>
        <div style={{ fontFamily: typography.rotulo, fontSize: 24, letterSpacing: 5, color: colors.vermelhoObra, fontWeight: 600 }}>{rotulo}</div>
        <div style={{ fontFamily: typography.texto, fontSize: 34, color: colors.tinta, marginTop: 8, fontWeight: 500 }}>{sub}</div>
      </div>
    </>
  );
};
