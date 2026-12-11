import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, useCurrentFrame } from "remotion";
import { Papel } from "../efeitos/Papel";
import { Varredura, Pincelada } from "../efeitos/Pincel";
import { TituloFoto } from "./TituloFoto";
import { colors, typography } from "../tokens";
import { curvas, duracoes } from "../movimento";
import render from "../assets/render-orla.jpg";
import hero from "../assets/hero.jpg";
import heroRecorte from "../assets/hero-recorte.png";
import logo from "../assets/logo-vermelho-branco.svg";
import "../fonts";

export const ETAPA2_FRAMES = 270;

const Fecho: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [6, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: curvas.entrada });
  const p = interpolate(f, [10, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: curvas.pincel });
  return (
    <AbsoluteFill>
      <Papel escuro />
      <div style={{ position: "absolute", left: 0, right: 0, top: 700, display: "flex", flexDirection: "column", alignItems: "center", opacity: a, transform: `translateY(${(1 - a) * 24}px)` }}>
        <Img src={logo} style={{ width: 640 }} />
        <div style={{ width: 640 * p, height: 8, background: colors.vermelho, marginTop: 44 }} />
        <div style={{ fontFamily: typography.rotulo, fontSize: 26, letterSpacing: 6, color: colors.concreto, marginTop: 30 }}>RUA EM MOVIMENTO</div>
      </div>
    </AbsoluteFill>
  );
};

/** Teste de movimento da etapa 2: dois títulos com foto nas letras, varredura vermelha entre cenas e fecho. 9 s, 9:16. */
export const TesteEtapa2: React.FC = () => {
  const f = useCurrentFrame();
  const v = (inicio: number) => interpolate(f, [inicio, inicio + duracoes.varredura], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: curvas.pincel });
  const v1 = v(80);
  const v2 = v(170);
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={90}>
        <AbsoluteFill>
          <Papel />
          <TituloFoto palavra="Desenho" foto={render} camada={{ x: -380, y: 60, w: 1840, h: 1035 }} tamanho={280} baseline={900} rotulo="01 · ESTUDO DE PROJETO" sub="Do desenho à pista" />
        </AbsoluteFill>
      </Sequence>
      <Sequence from={90} durationInFrames={90}>
        <AbsoluteFill>
          <Papel />
          <TituloFoto palavra="Pista" foto={hero} recorte={heroRecorte} camada={{ x: -560, y: 330, w: 1520, h: 1013 }} tamanho={470} baseline={900} rotulo="02 · RUA EM MOVIMENTO" sub="Quem anda desenha" />
        </AbsoluteFill>
      </Sequence>
      <Sequence from={180}>
        <Fecho />
      </Sequence>
      {v1 > 0 && v1 < 1 && <Varredura t={v1} />}
      {v2 > 0 && v2 < 1 && <Varredura t={v2} />}
    </AbsoluteFill>
  );
};
