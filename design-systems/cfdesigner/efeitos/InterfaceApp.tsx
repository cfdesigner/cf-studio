import React from "react";
import { AbsoluteFill, Easing, Img, OffthreadVideo, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { colors, fontFamilies } from "../tokens";
import "../fonts";

const c = colors.cinema;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const letra: React.CSSProperties = { fontFamily: fontFamilies.heading, fontWeight: 700, color: c.ink, lineHeight: 1, whiteSpace: "nowrap" };

export type InterfaceAppProps = {
  /** Vídeo da pessoa, 9:16. O áudio é do chamador. */
  video: string;
  /** Pergunta curta, digitada do quadro 10 até pouco antes do envio. */
  pergunta: string;
  /** Quadro do clique em enviar. */
  envia: number;
  /** Até três respostas, cada uma com miniatura e o quadro da palavra. */
  itens: { texto: string; em: number; imagem: string }[];
  /** Quadro em que a janela sai (fim da última palavra). */
  sai: number;
};

/** App genérico no peito: pergunta digitada, clique em enviar e respostas. Aprovado pelo dono em 04/12/2026. Base 1080x1920. */
export const InterfaceApp: React.FC<InterfaceAppProps> = ({ video, pergunta, envia, itens, sai }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mola = (em: number, d = 12) => spring({ frame: fr - em, fps, config: { damping: d, stiffness: 160, mass: 0.8 } });
  const fora = fr - sai;
  const saida = interpolate(fora, [0, 3, 7], [1, 1.06, 0.7], clamp);
  const opac = interpolate(fr, [3, 7], [0, 1], clamp) * interpolate(fora, [3, 7], [1, 0], clamp);
  const letras = Math.floor(interpolate(fr, [10, envia - 14], [0, pergunta.length], clamp));
  const abre = fr < envia + 4 ? 0 : mola(envia + 4, 14);
  const clique = interpolate(fr, [envia - 2, envia, envia + 4], [1, 0.84, 1], clamp);
  // o painel cresce para cima depois do envio: de campo de pergunta a janela de resposta
  const altura = 150 + abre * 290;
  const px = interpolate(fr, [envia - 20, envia - 4], [760, 930], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const py = interpolate(fr, [envia - 20, envia - 4], [1790, 1665], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill>
      <OffthreadVideo muted src={video} />
      {fora < 7 ? (
        <div style={{ position: "absolute", left: 60, width: 960, bottom: 190, height: altura, boxSizing: "border-box", borderRadius: 44, overflow: "hidden", background: "rgba(14,15,18,.74)", backdropFilter: "blur(30px) saturate(1.3)", border: "2px solid rgba(238,242,245,.22)", boxShadow: "0 40px 80px -30px rgba(0,0,0,.8)", opacity: opac, transform: `translateY(${(1 - mola(3)) * 160}px) scale(${saida})` }}>
          {/* resposta */}
          {fr >= envia + 4 ? (
            <div style={{ position: "absolute", left: 34, right: 34, top: 22 }}>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <div style={{ ...letra, fontSize: 36, background: c.amber, color: c.void, padding: "16px 26px", borderRadius: "30px 30px 8px 30px", transform: `scale(${mola(envia + 4)})`, transformOrigin: "100% 100%" }}>{pergunta}</div>
              </div>
              {fr < itens[0].em ? (
                <div style={{ display: "flex", gap: 14, marginTop: 40, marginLeft: 8 }}>
                  {[0, 1, 2].map((i) => <div key={i} style={{ width: 20, height: 20, borderRadius: 10, background: c.ink, opacity: 0.3 + 0.6 * Math.max(0, Math.sin(fr / 3 - i * 1.1)) }} />)}
                </div>
              ) : null}
              <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                {itens.map((item) => fr >= item.em - 3 ? (
                  <div key={item.texto} style={{ display: "flex", alignItems: "center", gap: 24, height: 94, padding: "0 16px", borderRadius: 26, background: "rgba(238,242,245,.09)", opacity: interpolate(fr - item.em + 3, [0, 4], [0, 1], clamp), transform: `translateY(${(1 - mola(item.em - 3, 11)) * 50}px)` }}>
                    <Img src={item.imagem} style={{ width: 70, height: 70, borderRadius: 18, objectFit: "cover" }} />
                    <div style={{ fontFamily: fontFamilies.display, fontSize: 58, lineHeight: 1, color: c.ink, textTransform: "uppercase", flex: 1 }}>{item.texto}</div>
                    <div style={{ width: 54, height: 54, borderRadius: 27, background: c.amber, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${mola(item.em + 3, 10)})` }}>
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={c.void} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5l5 5L20 6.5" /></svg>
                    </div>
                  </div>
                ) : null)}
              </div>
            </div>
          ) : (
            <>
              <div style={{ ...letra, position: "absolute", left: 48, top: 56, fontSize: 44 }}>
                {pergunta.slice(0, letras)}
                <span style={{ display: "inline-block", width: 4, height: 46, marginLeft: 6, verticalAlign: "middle", background: c.amber, opacity: Math.floor(fr / 9) % 2 ? 0.2 : 1 }} />
              </div>
              <div style={{ position: "absolute", right: 26, top: 24, width: 98, height: 98, borderRadius: 49, background: letras > 0 ? c.amber : "rgba(238,242,245,.2)", display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${clique})` }}>
                <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke={c.void} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
              </div>
            </>
          )}
        </div>
      ) : null}
      {/* ponteiro que clica em enviar */}
      {fr >= envia - 20 && fr < envia + 6 ? (
        <svg width="76" height="76" viewBox="0 0 24 24" style={{ position: "absolute", left: px, top: py, transform: `scale(${clique})`, filter: "drop-shadow(0 6px 8px rgba(0,0,0,.5))" }} fill="#fff" stroke={c.void} strokeWidth="1.2" strokeLinejoin="round">
          <path d="M4 2l15 11h-7l-3.5 7z" />
        </svg>
      ) : null}
    </AbsoluteFill>
  );
};
