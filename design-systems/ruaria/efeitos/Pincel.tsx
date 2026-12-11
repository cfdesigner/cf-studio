import React from "react";
import { colors } from "../tokens";

/** Filtro de borda rugosa (pincel seco). Colocar uma vez por cena. */
export const FiltroPincel: React.FC<{ id?: string }> = ({ id = "pincel" }) => (
  <svg width="0" height="0" style={{ position: "absolute" }}>
    <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.018 0.09" numOctaves="3" seed="3" result="r" />
      <feDisplacementMap in="SourceGraphic" in2="r" scale="46" xChannelSelector="R" yChannelSelector="G" />
    </filter>
  </svg>
);

/** Pincelada vermelha que se desenha da esquerda para a direita. progresso 0..1 */
export const Pincelada: React.FC<{ progresso: number; y: number; espessura?: number; inclinacao?: number; cor?: string; largura?: number }> = ({ progresso, y, espessura = 190, inclinacao = -6, cor = colors.vermelho, largura = 1080 }) => (
  <svg width={largura} height="100%" viewBox={`0 0 ${largura} 1920`} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
    <FiltroPincel id="pincel-linha" />
    <path d={`M -80 ${y} Q ${largura * 0.35} ${y + inclinacao * 6} ${largura * 0.7} ${y - inclinacao * 4} T ${largura + 80} ${y + inclinacao * 10}`} pathLength={1} fill="none" stroke={cor} strokeWidth={espessura} strokeLinecap="butt" strokeDasharray="1 1" strokeDashoffset={1 - progresso} filter="url(#pincel-linha)" transform={`rotate(${inclinacao * 0.7} ${largura / 2} ${y})`} />
  </svg>
);

/** Varredura vermelha em tela cheia (transição): cobre e libera. t 0..1 (0 fora à esquerda, .5 cobrindo, 1 fora à direita) */
export const Varredura: React.FC<{ t: number }> = ({ t }) => {
  const x = -120 + t * 240; // porcentagem
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
      <FiltroPincel id="pincel-varredura" />
      <div style={{ position: "absolute", top: "-6%", bottom: "-6%", left: 0, width: "100%", background: colors.vermelho, transform: `translateX(${x}%) skewX(-8deg)`, filter: "url(#pincel-varredura)" }} />
    </div>
  );
};
