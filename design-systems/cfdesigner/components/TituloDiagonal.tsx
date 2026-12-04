import React from "react";
import { colors, fontFamilies } from "../tokens";
import "../fonts";

const c = colors.cinema;

/** Duas linhas retas e a palavra de pincel na diagonal, por cima do fim da segunda. Aprovado pelo dono em 04/12/2026. */
export const TituloDiagonal: React.FC<{
  linha1: string;
  linha2: string;
  palavra: string;
  /** Estilo por letra da palavra de pincel, para animar (use `position: relative`). */
  estiloLetra?: (i: number, total: number) => React.CSSProperties;
}> = ({ linha1, linha2, palavra, estiloLetra }) => (
  <div style={{ position: "relative", fontFamily: fontFamilies.heading, fontWeight: 800, fontSize: 128, lineHeight: 0.92, letterSpacing: "-0.025em", color: "#fff", textAlign: "left", textShadow: "0 6px 30px rgba(0,0,0,.35)" }}>
    <div style={{ whiteSpace: "nowrap" }}>{linha1}</div>
    <div style={{ whiteSpace: "nowrap" }}>{linha2}</div>
    <div
      style={{
        position: "absolute", right: -120, top: 168, whiteSpace: "nowrap",
        fontFamily: fontFamilies.script, fontWeight: 400, fontSize: 168, lineHeight: 1, letterSpacing: 0, color: c.amber,
        transform: "rotate(-11deg)", textShadow: "0 4px 18px rgba(11,12,14,.85), 0 0 6px rgba(11,12,14,.7)",
      }}
    >
      {Array.from(palavra).map((letra, i, todas) => (
        <span key={i} style={estiloLetra?.(i, todas.length)}>{letra}</span>
      ))}
    </div>
  </div>
);
