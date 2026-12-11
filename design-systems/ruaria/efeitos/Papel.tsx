import React from "react";
import { AbsoluteFill } from "remotion";
import { colors } from "../tokens";

/** Papel de concreto: cinza claro com grão e manchas leves (referência: cartão de título com textura). */
export const Papel: React.FC<{ escuro?: boolean }> = ({ escuro }) => (
  <AbsoluteFill style={{ background: escuro ? colors.preto : "#D6D6D1" }}>
    <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: escuro ? 0.12 : 0.34, mixBlendMode: "multiply" }}>
      <filter id="grao">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grao)" />
    </svg>
    <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: escuro ? 0.1 : 0.22 }}>
      <filter id="mancha">
        <feTurbulence type="fractalNoise" baseFrequency="0.006 0.012" numOctaves="3" seed="9" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#mancha)" />
    </svg>
  </AbsoluteFill>
);
