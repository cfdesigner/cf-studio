import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { Papel } from "../efeitos/Papel";
import { colors, sombraTitulo, typography } from "../tokens";
import logo from "../assets/logos/logo-fundo-escuro.png";
import hero from "../assets/hero.jpg";
import heroRecorte from "../assets/hero-recorte.png";
import noturna from "../assets/portfolio/skatepark-photo-04.jpg";
import arvore from "../assets/portfolio/skatepark-photo-02.jpg";
import pistaRampa from "../assets/portfolio/skatepark-photo-03.jpg";
import solda from "../assets/portfolio/trinda-frame-02.jpg";
import obra from "../assets/portfolio/trinda-frame-01.jpg";
import grafite from "../assets/portfolio/trinda-frame-03.jpg";
import renderOrla from "../assets/portfolio/waterfront-render-02.jpg";
import refFila from "../assets/referencias/skates-fila.jpg";
import refCadarco from "../assets/referencias/salto-cadarco.jpg";
import refContraluz from "../assets/referencias/contraluz.jpg";
import refPorDoSol from "../assets/referencias/por-do-sol.jpg";
import "../fonts";

export const TEMPLATE_W = 1080;
export const TEMPLATE_H = 1350;

const rotulo = (extra?: React.CSSProperties): React.CSSProperties => ({ fontFamily: typography.rotulo, fontSize: 20, letterSpacing: 5, fontWeight: 500, textTransform: "uppercase", ...extra });
const bw: React.CSSProperties = { filter: "grayscale(1) contrast(1.25) brightness(0.92)" };

/** T1 · Premium escuro (referência de site do dono): grafite fosco, foto grande com fade, rótulos finos, cartões e botão vermelho. */
export const TemplatePremium: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 0%, #23262C 0%, ${colors.preto} 70%)`, color: colors.branco }}>
    <div style={{ position: "absolute", left: 64, right: 64, top: 56, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Img src={logo} style={{ height: 54 }} />
      <div style={rotulo({ color: colors.concreto, fontSize: 17 })}>Projetos · 2026</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 150, height: 560 }}>
      <Img src={noturna} style={{ width: "100%", height: "100%", objectFit: "cover", ...bw, filter: "grayscale(0.85) contrast(1.15) brightness(0.8)" }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${colors.preto}99 0%, transparent 25%, transparent 55%, ${colors.preto} 100%)` }} />
    </div>
    <div style={{ position: "absolute", left: 64, right: 64, top: 585 }}>
      <div style={rotulo({ color: colors.vermelho, marginBottom: 18 })}>Skatepark · Espaço público</div>
      <div style={{ fontFamily: typography.titulo, fontSize: 150, lineHeight: 0.92, textTransform: "uppercase" }}>
        <div style={{ position: "relative" }}>Do desenho</div>
        <div style={{ position: "relative", textShadow: sombraTitulo("11,11,12", 16) }}>à pista</div>
      </div>
      <div style={{ width: 70, height: 5, background: colors.vermelho, margin: "26px 0 20px" }} />
      <div style={{ fontFamily: typography.texto, fontSize: 28, lineHeight: 1.3, color: colors.concreto, maxWidth: 640 }}>Projeto, modelagem 3D e obra para espaços em que as pessoas querem ficar</div>
    </div>
    <div style={{ position: "absolute", left: 64, right: 64, bottom: 64, display: "flex", gap: 22 }}>
      {[{ f: renderOrla, t: "Estudo" }, { f: obra, t: "Obra" }, { f: arvore, t: "Em uso" }].map((c) => (
        <div key={c.t} style={{ flex: 1, background: colors.grafite, border: "1px solid #2B2E34", borderRadius: 4, overflow: "hidden" }}>
          <Img src={c.f} style={{ width: "100%", height: 150, objectFit: "cover", ...bw, filter: "grayscale(1) brightness(0.85)" }} />
          <div style={rotulo({ fontSize: 15, padding: "14px 18px", color: colors.branco })}>{c.t}</div>
        </div>
      ))}
      <div style={{ background: colors.vermelho, width: 150, display: "flex", alignItems: "center", justifyContent: "center", ...rotulo({ fontSize: 16, color: colors.branco, textAlign: "center", lineHeight: 1.4 }) }}>Fale com<br />a Ruaria ↗</div>
    </div>
  </AbsoluteFill>
);

/** T2 · Palavra vertical gigante (referência Istambul): palavra na lateral com foto dentro, pessoa por cima, papel de concreto. */
export const TemplateVertical: React.FC = () => (
  <AbsoluteFill>
    <Papel />
    <svg width="100%" height="100%" viewBox="0 0 1080 1350" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <mask id="mv"><text transform="translate(800 1270) rotate(-90)" fontFamily={typography.titulo} fontSize={760} fill="white" letterSpacing={4}>RUA</text></mask>
      </defs>
      <g mask="url(#mv)"><image href={hero} x={-953} y={200} width={1760} height={1173} preserveAspectRatio="none" style={{ filter: "grayscale(1) contrast(1.3) brightness(0.78)" }} /></g>
      <image href={heroRecorte} x={-953} y={200} width={1760} height={1173} preserveAspectRatio="none" style={{ filter: "grayscale(1) contrast(1.3) brightness(0.9)" }} />
    </svg>
    <div style={{ position: "absolute", right: 64, top: 64, background: colors.preto, padding: "18px 24px" }}><Img src={logo} style={{ height: 56 }} /></div>
    <div style={{ position: "absolute", left: 64, bottom: 64, ...rotulo({ color: colors.vermelhoObra, fontSize: 19 }) }}>01 · Rua em movimento</div>
    <div style={{ position: "absolute", right: 64, bottom: 64, textAlign: "right", fontFamily: typography.texto, fontSize: 30, lineHeight: 1.25, color: colors.tinta, width: 360, fontWeight: 500 }}>Um lugar<br />para ficar</div>
  </AbsoluteFill>
);

/** T3 · Faixas diagonais (referência RECONNECT): duas faixas pretas cruzando a foto, texto fino ao longo delas. */
export const TemplateFaixas: React.FC = () => (
  <AbsoluteFill style={{ background: colors.branco }}>
    <Papel />
    <div style={{ position: "absolute", left: 120, right: 120, top: 180, bottom: 180, overflow: "hidden", background: colors.preto }}>
      <Img src={solda} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "35% 50%", ...bw, filter: "grayscale(1) contrast(1.3) brightness(0.85)" }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${colors.preto}CC, transparent 40%, transparent 60%, ${colors.preto}CC)` }} />
    </div>
    {[{ top: 260, rot: -20, txt: "RUARIA SKATEPARKS · DO CONCEITO À OBRA", cor: colors.preto }, { top: 1175, rot: -20, txt: "PISTAS PÚBLICAS E PRIVADAS · MODELAGEM 3D E BIM", cor: colors.vermelho }].map((b) => (
      <div key={b.top} style={{ position: "absolute", left: -200, width: 1480, top: b.top, height: 78, background: b.cor, transform: `rotate(${b.rot}deg)`, display: "flex", alignItems: "center", justifyContent: "center", ...rotulo({ color: colors.branco, fontSize: 24, letterSpacing: 8 }) }}>{b.txt}</div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 560, textAlign: "center", fontFamily: typography.titulo, fontSize: 190, lineHeight: 0.9, textTransform: "uppercase", color: colors.branco, mixBlendMode: "normal" }}>
      <div style={{ position: "relative" }}>Obra</div>
      <div style={{ position: "relative", textShadow: sombraTitulo("4,8,18", 18) }}>em movimento</div>
    </div>
    <div style={{ position: "absolute", left: "50%", top: 52, transform: "translateX(-50%)", background: colors.preto, padding: "12px 20px" }}><Img src={logo} style={{ height: 48 }} /></div>
  </AbsoluteFill>
);

/** T4 · Colagem P&B com bloco vermelho (referência de colagem urbana): painéis, fios finos e um bloco de cor. */
export const TemplateColagem: React.FC = () => {
  const p = (f: string, s: React.CSSProperties, pos = "center") => <Img src={f} style={{ position: "absolute", objectFit: "cover", objectPosition: pos, ...bw, ...s }} />;
  return (
    <AbsoluteFill style={{ background: colors.branco }}>
      <Papel />
      {p(obra, { left: 64, top: 64, width: 520, height: 400 })}
      {p(pistaRampa, { left: 600, top: 140, width: 416, height: 520 }, "50% 60%")}
      {p(noturna, { left: 64, top: 480, width: 390, height: 300 })}
      {p(grafite, { left: 470, top: 676, width: 546, height: 308 })}
      <div style={{ position: "absolute", left: 64, top: 796, width: 390, height: 188, background: colors.vermelho, ...rotulo({ color: colors.branco, fontSize: 15, padding: 22, display: "flex", alignItems: "flex-end" }) }}>Ruaria Skateparks</div>
      <div style={{ position: "absolute", left: 64, top: 1000, right: 64, height: 2, background: colors.tinta }} />
      <div style={{ position: "absolute", left: 540, top: 40, width: 2, height: 960, background: colors.tinta, opacity: 0.35 }} />
      <div style={{ position: "absolute", left: 64, top: 1030 }}>
        <div style={{ fontFamily: typography.titulo, fontSize: 172, lineHeight: 0.88, textTransform: "uppercase", color: colors.preto }}>Da obra à rua</div>
        <div style={{ ...rotulo({ color: colors.vermelhoObra, fontSize: 19 }), marginTop: 18 }}>Skate · Arquitetura · Cidade</div>
      </div>
      <div style={{ position: "absolute", right: 64, bottom: 64 }}><div style={{ background: colors.preto, padding: "14px 20px" }}><Img src={logo} style={{ height: 44 }} /></div></div>
    </AbsoluteFill>
  );
};

/** Linha técnica: assinatura da v0.2. Fios de planta sobre a foto, um único elemento em vermelho. */
export const LinhaTecnica: React.FC<{ w: number; h: number; fio?: string }> = ({ w, h, fio = colors.branco }) => (
  <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ position: "absolute", inset: 0 }}>
    <g fill="none" stroke={fio} strokeOpacity={0.4} strokeWidth={1.5}>
      <line x1={w * 0.35} y1={h} x2={w} y2={h * 0.28} />
      <line x1={w * 0.5} y1={h} x2={w} y2={h * 0.42} />
      <circle cx={w * 0.7} cy={h * 0.5} r={90} />
      <circle cx={w * 0.7} cy={h * 0.5} r={170} strokeDasharray="6 8" strokeOpacity={0.26} />
      <path d={`M${w * 0.7} ${h * 0.5 - 70}v140M${w * 0.7 - 70} ${h * 0.5}h140`} />
      <path d={`M${w * 0.5} ${h * 0.88}H${w * 0.9}M${w * 0.5} ${h * 0.88 - 9}v18M${w * 0.9} ${h * 0.88 - 9}v18`} />
    </g>
    <g fill="none" stroke={colors.vermelho} strokeWidth={2.5}>
      <line x1={w * 0.7} y1={h * 0.1} x2={w * 0.7} y2={h * 0.9} />
      <circle cx={w * 0.7} cy={h * 0.1} r={15} />
      <circle cx={w * 0.7} cy={h * 0.9} r={15} />
    </g>
    <g fill={fio} fillOpacity={0.85} fontFamily={typography.rotulo} fontSize={13}>
      <text x={w * 0.7 - 4.5} y={h * 0.1 + 4.5}>A</text>
      <text x={w * 0.7 - 4.5} y={h * 0.9 + 4.5}>A</text>
    </g>
  </svg>
);

/** T1 v0.2 · Premium escuro com linha técnica: menos texto, mais foto, vermelho em um ponto. */
export const TemplatePremium2: React.FC = () => (
  <AbsoluteFill style={{ background: colors.preto, color: colors.branco }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 860 }}>
      <Img src={noturna} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.55) contrast(1.1) brightness(0.78)" }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${colors.preto}CC 0%, transparent 22%, transparent 55%, ${colors.preto} 100%)` }} />
      <LinhaTecnica w={1080} h={860} />
    </div>
    <div style={{ position: "absolute", left: 72, right: 72, top: 64, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Img src={logo} style={{ height: 50 }} />
      <div style={rotulo({ color: colors.concreto, fontSize: 15, letterSpacing: 6 })}>Skatepark</div>
    </div>
    <div style={{ position: "absolute", left: 72, right: 72, bottom: 76 }}>
      <div style={{ fontFamily: typography.titulo, fontSize: 124, lineHeight: 0.94, textTransform: "uppercase" }}>
          <div style={{ position: "relative" }}>Do desenho</div>
          <div style={{ position: "relative", textShadow: sombraTitulo("11,11,12") }}>à pista</div>
        </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 34, borderTop: `1px solid #2B2E34`, paddingTop: 26 }}>
        <div style={{ fontFamily: typography.texto, fontWeight: 300, fontSize: 28, lineHeight: 1.3, color: colors.concreto, maxWidth: 560 }}>Projeto, modelagem 3D e obra para espaços em que as pessoas querem ficar</div>
        <div style={rotulo({ color: colors.branco, fontSize: 16, letterSpacing: 5 })}>ruariaskateparks ↗</div>
      </div>
    </div>
  </AbsoluteFill>
);

/** T1 v0.3 · Noite: mesma peça sobre o azul-noite do briefing, fios em azul gelo, vermelho só no eixo. */
export const TemplatePremium3: React.FC = () => (
  <AbsoluteFill style={{ background: colors.noite, color: colors.branco }}>
    <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 860 }}>
      <Img src={noturna} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "saturate(0.55) contrast(1.1) brightness(0.78)" }} />
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${colors.noite}CC 0%, transparent 22%, transparent 55%, ${colors.noite} 100%)` }} />
      <LinhaTecnica w={1080} h={860} fio={colors.azulGelo} />
    </div>
    <div style={{ position: "absolute", left: 72, right: 72, top: 64, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Img src={logo} style={{ height: 50 }} />
      <div style={rotulo({ color: colors.azulGelo, fontSize: 15, letterSpacing: 6 })}>Skatepark</div>
    </div>
    <div style={{ position: "absolute", left: 72, right: 72, bottom: 76 }}>
      <div style={{ fontFamily: typography.titulo, fontSize: 124, lineHeight: 0.94, textTransform: "uppercase" }}>
          <div style={{ position: "relative" }}>Do desenho</div>
          <div style={{ position: "relative", textShadow: sombraTitulo("7,15,31") }}>à pista</div>
        </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginTop: 34, borderTop: `1px solid ${colors.azulGelo}55`, paddingTop: 26 }}>
        <div style={{ fontFamily: typography.texto, fontWeight: 300, fontSize: 28, lineHeight: 1.3, color: "#AEB6C4", maxWidth: 560 }}>Estética, estrutura e utilidade em cada pista</div>
        <div style={rotulo({ color: colors.azulGelo, fontSize: 16, letterSpacing: 5 })}>ruariaskateparks ↗</div>
      </div>
    </div>
  </AbsoluteFill>
);

const gelo = colors.azulGelo;
const tonNoite: React.CSSProperties = { filter: "grayscale(1) contrast(1.15) brightness(0.8)" };
const veuNoite = (o = 0.5): React.CSSProperties => ({ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${colors.marinho}, ${colors.noite})`, opacity: o });

/** T2 v0.3 · Noite: palavra vertical gigante com a foto de apoio dentro (tratamento azul-noite), vermelho em um único ponto. */
export const TemplateVerticalNoite: React.FC = () => (
  <AbsoluteFill style={{ background: colors.noite, color: colors.branco }}>
    <svg width="100%" height="100%" viewBox="0 0 1080 1350" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <mask id="mvn"><text transform="translate(800 1270) rotate(-90)" fontFamily={typography.titulo} fontSize={760} fill="white" letterSpacing={4}>RUA</text></mask>
      </defs>
      <g mask="url(#mvn)"><image href={refFila} x={-700} y={60} width={1950} height={1300} preserveAspectRatio="xMidYMid slice" /></g>
      <path d="M72 1270H840M72 1262v16M840 1262v16" stroke={gelo} strokeOpacity={0.5} strokeWidth={1.5} fill="none" />
    </svg>
    <div style={{ position: "absolute", right: 64, top: 64 }}><Img src={logo} style={{ height: 54 }} /></div>
    <div style={{ position: "absolute", left: 64, top: 70, ...rotulo({ color: gelo, fontSize: 17 }) }}>01 · Rua em movimento</div>
    <div style={{ position: "absolute", right: 64, bottom: 64, textAlign: "right", width: 360 }}>
      <div style={{ width: 70, height: 5, background: colors.vermelho, marginLeft: "auto", marginBottom: 22 }} />
      <div style={{ fontFamily: typography.texto, fontWeight: 300, fontSize: 32, lineHeight: 1.22, color: "#AEB6C4" }}>Um lugar<br />para ficar</div>
    </div>
  </AbsoluteFill>
);

/** T3 v0.3 · Noite: foto cheia com duas faixas diagonais (marinho e vermelho) e título em planos. */
export const TemplateFaixasNoite: React.FC = () => (
  <AbsoluteFill style={{ background: colors.noite, color: colors.branco }}>
    <Img src={refCadarco} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "60% 50%" }} />
    <div style={{ position: "absolute", inset: 0, background: `linear-gradient(180deg, ${colors.noite}CC 0%, transparent 28%, transparent 55%, ${colors.noite}EE 100%)` }} />
    {[{ top: 250, cor: colors.marinho, txt: "RUARIA SKATEPARKS · DO CONCEITO À OBRA", t: gelo }, { top: 1180, cor: colors.vermelho, txt: "PISTAS PÚBLICAS E PRIVADAS · 3D E BIM", t: colors.branco }].map((b) => (
      <div key={b.top} style={{ position: "absolute", left: -200, width: 1480, top: b.top, height: 74, background: b.cor, transform: "rotate(-20deg)", display: "flex", alignItems: "center", justifyContent: "center", ...rotulo({ color: b.t, fontSize: 19, letterSpacing: 7 }) }}>{b.txt}</div>
    ))}
    <div style={{ position: "absolute", left: 0, right: 0, top: 620, textAlign: "center", fontFamily: typography.titulo, fontSize: 176, lineHeight: 0.92, textTransform: "uppercase", whiteSpace: "nowrap" }}>
      <div style={{ position: "relative" }}>Obra</div>
      <div style={{ position: "relative", textShadow: sombraTitulo("4,8,18", 18) }}>em movimento</div>
    </div>
    <div style={{ position: "absolute", left: "50%", top: 56, transform: "translateX(-50%)" }}><Img src={logo} style={{ height: 52 }} /></div>
  </AbsoluteFill>
);

/** T4 v0.3 · Noite: colagem de painéis em tom azul-noite, bloco vermelho e fios finos em azul gelo. */
export const TemplateColagemNoite: React.FC = () => {
  const p = (f: string, s: React.CSSProperties, pos = "center", real = false) => (
    <div style={{ position: "absolute", overflow: "hidden", ...s }}>
      <Img src={f} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: pos, ...(real ? tonNoite : {}) }} />
      {real ? <div style={veuNoite(0.45)} /> : null}
    </div>
  );
  return (
    <AbsoluteFill style={{ background: colors.noite, color: colors.branco }}>
      {p(obra, { left: 64, top: 64, width: 520, height: 400 }, "center", true)}
      {p(refContraluz, { left: 600, top: 140, width: 416, height: 520 }, "45% 60%")}
      {p(noturna, { left: 64, top: 480, width: 390, height: 300 }, "center", true)}
      {p(refPorDoSol, { left: 470, top: 676, width: 546, height: 308 }, "50% 60%")}
      <div style={{ position: "absolute", left: 64, top: 796, width: 390, height: 188, background: colors.vermelho, ...rotulo({ color: colors.branco, fontSize: 15, padding: 22, display: "flex", alignItems: "flex-end" }) }}>Ruaria Skateparks</div>
      <div style={{ position: "absolute", left: 64, top: 1000, right: 64, height: 1, background: gelo, opacity: 0.6 }} />
      <div style={{ position: "absolute", left: 540, top: 40, width: 1, height: 960, background: gelo, opacity: 0.25 }} />
      <div style={{ position: "absolute", left: 64, top: 1030 }}>
        <div style={{ fontFamily: typography.titulo, fontSize: 172, lineHeight: 0.88, textTransform: "uppercase" }}>Da obra à rua</div>
        <div style={{ ...rotulo({ color: gelo, fontSize: 19 }), marginTop: 18 }}>Skate · Arquitetura · Cidade</div>
      </div>
      <div style={{ position: "absolute", right: 64, bottom: 64 }}><Img src={logo} style={{ height: 46 }} /></div>
    </AbsoluteFill>
  );
};
