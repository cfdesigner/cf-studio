import React from "react";
import { colors, fontFamilies } from "../../design-systems/cfdesigner/tokens";
import "../../design-systems/cfdesigner/fonts";

const c = colors.cinema;

/** "começa" / "com uma" em duas linhas e "ideia" de pincel, na diagonal, por cima do fim de "uma". */
export const TituloIdeia: React.FC<{
  estiloLetra?: (i: number, total: number) => React.CSSProperties;
}> = ({ estiloLetra }) => (
  <div style={{ position: "relative", fontFamily: fontFamilies.heading, fontWeight: 800, fontSize: 128, lineHeight: 0.92, letterSpacing: "-0.025em", color: "#fff", textAlign: "left", textShadow: "0 6px 30px rgba(0,0,0,.35)" }}>
    <div style={{ whiteSpace: "nowrap" }}>começa</div>
    <div style={{ whiteSpace: "nowrap" }}>com uma</div>
    <div
      style={{
        position: "absolute", right: -120, top: 168, whiteSpace: "nowrap",
        fontFamily: fontFamilies.script, fontWeight: 400, fontSize: 168, lineHeight: 1, letterSpacing: 0, color: c.amber,
        transform: "rotate(-11deg)", textShadow: "0 4px 18px rgba(11,12,14,.85), 0 0 6px rgba(11,12,14,.7)",
      }}
    >
      {Array.from("ideia").map((letra, i, todas) => (
        <span key={i} style={estiloLetra?.(i, todas.length)}>{letra}</span>
      ))}
    </div>
  </div>
);
