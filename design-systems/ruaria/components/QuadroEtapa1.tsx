import React from "react";
import { AbsoluteFill, Img } from "remotion";
import hero from "../assets/hero.jpg";
import logo from "../assets/logos/logo-fundo-escuro.png";
import { colors, typography, sombraTitulo } from "../tokens";
import "../fonts";

const Amostra: React.FC<{ cor: string; nome: string; hex: string; papel: string; escuro?: boolean; grande?: boolean }> = ({ cor, nome, hex, papel, escuro, grande }) => (
  <div style={{ background: cor, flex: grande ? 2.2 : 1, padding: 28, display: "flex", flexDirection: "column", justifyContent: "flex-end", color: escuro ? colors.preto : colors.branco, border: cor === colors.preto ? `1px solid ${colors.grafite}` : "none" }}>
    <div style={{ fontFamily: typography.rotulo, fontSize: 15, letterSpacing: 2, textTransform: "uppercase", opacity: 0.75 }}>{papel}</div>
    <div style={{ fontFamily: typography.texto, fontSize: grande ? 40 : 28, fontWeight: 600, lineHeight: 1.1 }}>{nome}</div>
    <div style={{ fontFamily: typography.rotulo, fontSize: 18, opacity: 0.85 }}>{hex}</div>
  </div>
);

/** Etapa 1: cores, tipografia e um quadro de componentes (para aprovação). */
export const QuadroEtapa1: React.FC = () => (
  <AbsoluteFill style={{ background: colors.preto, color: colors.branco, padding: 64, gap: 40, flexDirection: "row" }}>
    {/* coluna esquerda: marca, paleta, tipografia */}
    <div style={{ flex: 1.25, display: "flex", flexDirection: "column", gap: 28 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Img src={logo} style={{ height: 78 }} />
        <div style={{ fontFamily: typography.rotulo, fontSize: 16, letterSpacing: 3, color: colors.concreto }}>DESIGN SYSTEM · ETAPA 1</div>
      </div>
      <div style={{ display: "flex", height: 330, gap: 0 }}>
        <Amostra cor={colors.vermelho} nome="Vermelho Ruaria" hex="#FF1A1A" papel="Protagonista" grande />
        <Amostra cor={colors.preto} nome="Preto" hex="#0B0B0C" papel="Fundo" />
        <Amostra cor={colors.branco} nome="Branco" hex="#F4F4F1" papel="Texto" escuro />
      </div>
      <div style={{ display: "flex", height: 130 }}>
        <Amostra cor={colors.vermelhoObra} nome="Vermelho obra" hex="#C4151C" papel="Áreas grandes" />
        <Amostra cor={colors.grafite} nome="Grafite" hex="#1B1B1D" papel="Cartões" />
        <Amostra cor={colors.concreto} nome="Concreto" hex="#B9B9B3" papel="Apoio" escuro />
      </div>
      <div style={{ fontFamily: typography.rotulo, fontSize: 14, letterSpacing: 2, color: colors.concreto }}>AMARELO E AZUL DO SITE ATUAL SAEM (APOIO PONTUAL NO MÁXIMO)</div>
      {/* tipografia */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 6 }}>
        <div style={{ fontFamily: typography.rotulo, fontSize: 14, letterSpacing: 3, color: colors.concreto }}>TÍTULO · OPÇÃO A · ANTON (CONDENSADA, ALTA)</div>
        <div style={{ fontFamily: "Anton", fontSize: 104, lineHeight: 0.9, textTransform: "uppercase" }}>Rua em movimento</div>
        <div style={{ fontFamily: typography.rotulo, fontSize: 14, letterSpacing: 3, color: colors.concreto, marginTop: 14 }}>OPÇÃO B · ARCHIVO BLACK (LARGA, PESADA)</div>
        <div style={{ fontFamily: "Archivo Black", fontSize: 72, lineHeight: 0.9, textTransform: "uppercase" }}>Rua em movimento</div>
        <div style={{ fontFamily: typography.texto, fontSize: 26, lineHeight: 1.22, color: colors.concreto, marginTop: 16 }}>Texto de apoio em Outfit. Projetamos pistas e espaços públicos para conectar pessoas à cidade</div>
      </div>
    </div>
    {/* coluna direita: aplicação */}
    <div style={{ flex: 1, position: "relative", overflow: "hidden", borderRadius: 4 }}>
      <Img src={hero} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "62% 50%" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(11,11,12,0) 45%, rgba(11,11,12,0.92) 100%)" }} />
      <div style={{ position: "absolute", top: 36, left: 36, background: colors.vermelho, color: colors.branco, fontFamily: typography.rotulo, fontSize: 17, fontWeight: 500, letterSpacing: 3, padding: "10px 16px" }}>OBRA · TRINDA TIME'S</div>
      <div style={{ position: "absolute", left: 36, right: 36, bottom: 40 }}>
        <div style={{ fontFamily: "Anton", fontSize: 112, lineHeight: 0.94, textTransform: "uppercase" }}>
          <div style={{ position: "relative" }}>Do desenho</div>
          <div style={{ position: "relative", textShadow: sombraTitulo("11,11,12", 12) }}>à pista</div>
        </div>
        <div style={{ width: 90, height: 6, background: colors.vermelho, margin: "20px 0 14px" }} />
        <div style={{ fontFamily: typography.texto, fontSize: 22, color: colors.concreto }}>Capa de Reel · exemplo de aplicação</div>
      </div>
    </div>
  </AbsoluteFill>
);
