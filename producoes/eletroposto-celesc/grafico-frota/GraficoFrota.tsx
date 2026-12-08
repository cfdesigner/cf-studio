// Eletroposto CELESC: gráfico animado da frota de elétricos (Brasil e Santa Catarina).
// Design system CERTI, 16:9. Texto da locução:
// "Em 2015, o Brasil emplacou menos de mil veículos elétricos e híbridos. Em 2026, foram mais de 430 mil
//  só até outubro. Em Santa Catarina, os cerca de 200 elétricos do início do projeto viraram uma frota de
//  mais de 23 mil, somando os híbridos plug-in."
// Linguagem verde da série (etapas 1 e 2) com Nunito Sans: decisão do dono em 08/12/2026. Sem janela de Libras nesta etapa.
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import "./fontesLocais"; // Nunito Sans do CERTI, de arquivos locais
import { colors, fontFamilies } from "../../../design-systems/certi/tokens";

export const FPS = 30;
const s = (seg: number) => Math.round(seg * FPS);

// Linha do tempo (segundos). Ajustar ao tempo real da locução na edição.
export const T = {
  // Cena 1: Brasil
  t1Topo: 0.2,
  t1Base: 0.5,
  linha2015: 1.0,
  linha2026: 3.8,
  cresce2026: 2.2,
  vezes1: 6.4,
  sai1: 8.2,
  // Cena 2: Santa Catarina
  t2Topo: 8.8,
  t2Base: 9.1,
  pontos: 9.6,
  inicio: 10.2,
  enche: 12.0,
  encheDur: 3.0,
  vezes2: 15.2,
  sai2: 17.4,
  fim: 18.0,
};
export const GRAFICO_FROTA_FRAMES = s(T.fim);

/** Verde dos números e destaques da série, medido nos vídeos das etapas 1 e 2. */
const VERDE = "#50f540";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const saida = Easing.bezier(0, 0, 0.58, 1); // ease-out do CERTI (preenchimento medido no site)
const fmt = (n: number) => Math.round(n).toLocaleString("pt-BR");

/** Sobe de baixo para cima com fade (400 ms). */
const Sobe: React.FC<{ em: number; children: React.ReactNode; style?: React.CSSProperties; dist?: number }> = ({ em, children, style, dist = 28 }) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [s(em), s(em + 0.4)], [0, 1], { ...clamp, easing: saida });
  return <div style={{ ...style, opacity: p, transform: `translateY(${(1 - p) * dist}px)` }}>{children}</div>;
};

/** Título em duas linhas: a de cima aparece primeiro, a de baixo sobe depois (preferência do dono). */
const Titulo: React.FC<{ topo: string; base: string; emTopo: number; emBase: number }> = ({ topo, base, emTopo, emBase }) => (
  <div style={{ position: "absolute", left: 200, top: 150 }}>
    <Sobe em={emTopo} dist={14}>
      <div style={{ fontFamily: fontFamilies.sans, fontWeight: 800, fontSize: 26, letterSpacing: "0.16em", color: VERDE, textTransform: "uppercase" }}>{topo}</div>
    </Sobe>
    <div style={{ overflow: "hidden", paddingTop: 2 }}>
      <Sobe em={emBase} dist={60}>
        <div style={{ fontFamily: fontFamilies.sans, fontWeight: 300, fontSize: 54, color: colors.white, lineHeight: 1.05 }}>{base}</div>
      </Sobe>
    </div>
  </div>
);

/** Rótulo "mais de N vezes" com fio fino. */
const Vezes: React.FC<{ em: number; valor: string; left: number; top: number }> = ({ em, valor, left, top }) => {
  const f = useCurrentFrame();
  const fio = interpolate(f, [s(em + 0.15), s(em + 0.55)], [0, 1], { ...clamp, easing: saida });
  return (
    <div style={{ position: "absolute", left, top, fontFamily: fontFamilies.sans, color: colors.white }}>
      <Sobe em={em} dist={20}>
        <div style={{ fontWeight: 300, fontSize: 28, letterSpacing: "0.04em", textTransform: "uppercase", lineHeight: 0.9 }}>mais de</div>
        <div style={{ fontWeight: 900, fontSize: 96, lineHeight: 0.84, color: VERDE }}>{valor}</div>
        <div style={{ fontWeight: 700, fontSize: 26, letterSpacing: "0.06em", textTransform: "uppercase", lineHeight: 0.9, marginTop: 4 }}>vezes</div>
      </Sobe>
      <div style={{ height: 2, width: 140 * fio, background: colors.white, marginTop: 14 }} />
    </div>
  );
};

// ---------------------------------------------------------------- Cena 1: Brasil
const BARRA_X = 200;
const BARRA_MAX = 1100; // 430 mil
const BARRA_H = 56;

const Brasil: React.FC = () => {
  const f = useCurrentFrame();
  const out = interpolate(f, [s(T.sai1), s(T.sai1 + 0.4)], [1, 0], clamp);
  const w2015 = interpolate(f, [s(T.linha2015 + 0.2), s(T.linha2015 + 0.7)], [0, Math.max(4, (1000 / 430000) * BARRA_MAX)], { ...clamp, easing: saida });
  const p2026 = interpolate(f, [s(T.linha2026 + 0.2), s(T.linha2026 + 0.2 + T.cresce2026)], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) });
  const v2026 = 430000 * p2026;
  // brilho que marca a barra mínima de 2015
  const pulso = 0.5 + 0.5 * Math.sin((f / FPS) * Math.PI * 2 * 0.8);
  const marca = interpolate(f, [s(T.linha2015 + 0.7), s(T.linha2015 + 1)], [0, 1], clamp);
  const trilho1 = interpolate(f, [s(T.linha2015), s(T.linha2015 + 0.4)], [0, 1], clamp);
  const trilho2 = interpolate(f, [s(T.linha2026), s(T.linha2026 + 0.4)], [0, 1], clamp);
  const ano: React.CSSProperties = { fontFamily: fontFamilies.sans, fontWeight: 800, fontSize: 30, color: colors.white, letterSpacing: "0.06em", width: 110 };
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <Titulo topo="Brasil" base="veículos elétricos e híbridos emplacados" emTopo={T.t1Topo} emBase={T.t1Base} />

      {/* 2015 */}
      <Sobe em={T.linha2015} style={{ position: "absolute", left: BARRA_X, top: 352, display: "flex", alignItems: "flex-end", gap: 24 }}>
        <div style={{ ...ano, lineHeight: 1 }}>2015</div>
        <div style={{ fontFamily: fontFamilies.sans, color: colors.white }}>
          <div style={{ fontWeight: 300, fontSize: 24, letterSpacing: "0.04em", textTransform: "uppercase", lineHeight: 0.9 }}>menos de</div>
          <div style={{ fontWeight: 900, fontSize: 60, lineHeight: 0.86 }}>1.000</div>
        </div>
      </Sobe>
      <div style={{ position: "absolute", left: BARRA_X, top: 440, width: BARRA_MAX, height: BARRA_H, background: "rgba(255,255,255,0.06)", borderRadius: 4, opacity: trilho1 }} />
      <div style={{ position: "absolute", left: BARRA_X, top: 440, width: w2015, height: BARRA_H, background: colors.white, borderRadius: 2 }} />
      <div style={{ position: "absolute", left: BARRA_X - 14, top: 440 - 14, width: 32, height: BARRA_H + 28, borderRadius: 16, border: `2px solid ${VERDE}`, opacity: marca * (0.35 + 0.65 * pulso) }} />

      {/* 2026 */}
      <Sobe em={T.linha2026} style={{ position: "absolute", left: BARRA_X, top: 528, display: "flex", alignItems: "flex-start", gap: 24 }}>
        <div style={{ ...ano, lineHeight: 1, marginTop: 14 }}>2026</div>
        <div style={{ fontFamily: fontFamilies.sans, color: colors.white, fontVariantNumeric: "tabular-nums" }}>
          <div style={{ fontWeight: 900, fontSize: 60, lineHeight: 0.86, color: VERDE }}>
            <span>+</span>
            {fmt(v2026)}
          </div>
          <div style={{ fontWeight: 300, fontSize: 24, letterSpacing: "0.04em", textTransform: "uppercase", lineHeight: 0.9, marginTop: 4 }}>até outubro</div>
        </div>
      </Sobe>
      <div style={{ position: "absolute", left: BARRA_X, top: 640, width: BARRA_MAX, height: BARRA_H, background: "rgba(255,255,255,0.06)", borderRadius: 4, opacity: trilho2 }} />
      <div style={{ position: "absolute", left: BARRA_X, top: 640, width: BARRA_MAX * p2026, height: BARRA_H, background: VERDE, borderRadius: 4 }} />

      <Vezes em={T.vezes1} valor="430" left={1400} top={180} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- Cena 2: Santa Catarina
const COLS = 23;
const ROWS = 10; // 230 pontos, cada um = 100 veículos
const PASSO = 38;
const PONTO = 22;
const GX = 200;
const GY = 360;

const SantaCatarina: React.FC = () => {
  const f = useCurrentFrame();
  const in2 = interpolate(f, [s(T.t2Topo - 0.2), s(T.t2Topo)], [0, 1], clamp);
  const out = interpolate(f, [s(T.sai2), s(T.sai2 + 0.4)], [1, 0], clamp);
  const grade = interpolate(f, [s(T.pontos), s(T.pontos + 0.5)], [0, 1], { ...clamp, easing: saida });
  const inicio = interpolate(f, [s(T.inicio), s(T.inicio + 0.3)], [0, 1], clamp);
  const pEnche = interpolate(f, [s(T.enche), s(T.enche + T.encheDur)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const acesos = 2 + (COLS * ROWS - 2) * pEnche;
  const valor = interpolate(pEnche, [0, 1], [200, 23000]);
  const fim = pEnche > 0.98;
  const ano = fim ? "2026" : "2015"; // sem anos intermediários: só há dado do início e de hoje
  // rótulos de apoio somem durante a contagem e voltam no fim (início → frota atual)
  const apoio = pEnche <= 0 ? 1 : fim ? interpolate(f, [s(T.enche + T.encheDur), s(T.enche + T.encheDur + 0.3)], [0, 1], clamp) : interpolate(f, [s(T.enche), s(T.enche + 0.2)], [1, 0], clamp);

  const pontos: React.ReactNode[] = [];
  for (let c = 0; c < COLS; c++) {
    for (let r = 0; r < ROWS; r++) {
      const i = c * ROWS + r; // enche coluna por coluna, da esquerda para a direita
      const aceso = i < 2 ? inicio : Math.max(0, Math.min(1, acesos - i));
      pontos.push(
        <div
          key={i}
          style={{
            position: "absolute",
            left: GX + c * PASSO,
            top: GY + r * PASSO,
            width: PONTO,
            height: PONTO,
            borderRadius: PONTO / 2,
            background: aceso > 0 ? VERDE : "rgba(255,255,255,0.12)",
            opacity: aceso > 0 ? 0.35 + 0.65 * aceso : grade,
            transform: `scale(${aceso > 0 ? 0.7 + 0.3 * aceso : grade})`,
          }}
        />,
      );
    }
  }
  return (
    <AbsoluteFill style={{ opacity: in2 * out }}>
      <Titulo topo="Santa Catarina" base="elétricos e híbridos plug-in" emTopo={T.t2Topo} emBase={T.t2Base} />
      {pontos}
      <Sobe em={T.pontos + 0.3} style={{ position: "absolute", left: GX, top: GY + ROWS * PASSO + 18, fontFamily: fontFamilies.sans, fontSize: 22, fontWeight: 600, color: "rgba(255,255,255,0.7)", letterSpacing: "0.04em", display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ width: 16, height: 16, borderRadius: 8, background: VERDE, display: "inline-block" }} /> cada ponto = 100 veículos
      </Sobe>

      <Sobe em={T.inicio} style={{ position: "absolute", left: 1150, top: 360, fontFamily: fontFamilies.sans, color: colors.white, fontVariantNumeric: "tabular-nums" }}>
        <div style={{ fontWeight: 800, fontSize: 30, letterSpacing: "0.06em", lineHeight: 1, marginBottom: 14, opacity: apoio }}>{ano}</div>
        <div style={{ fontWeight: 300, fontSize: 26, letterSpacing: "0.04em", textTransform: "uppercase", lineHeight: 0.9, opacity: apoio }}>{fim ? "\u00a0" : "cerca de"}</div>
        <div style={{ fontWeight: 900, fontSize: 96, lineHeight: 0.84, color: fim ? VERDE : colors.white }}>
          {fim ? <span>+</span> : null}
          {fmt(valor)}
        </div>
        <div style={{ fontWeight: 700, fontSize: 24, letterSpacing: "0.06em", textTransform: "uppercase", lineHeight: 0.9, marginTop: 4, opacity: apoio }}>{fim ? "frota atual" : "início do projeto"}</div>
      </Sobe>

      <Vezes em={T.vezes2} valor="100" left={1400} top={150} />
    </AbsoluteFill>
  );
};

export const GraficoFrota: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(ellipse at 30% 40%, #0a5b8f 0%, ${colors.deep} 55%, ${colors.navy} 100%)` }}>
    <Brasil />
    <SantaCatarina />
  </AbsoluteFill>
);

// Versão para colocar por cima de um take: sem fundo (transparente).
export const GraficoFrotaAlpha: React.FC = () => (
  <AbsoluteFill>
    <Brasil />
    <SantaCatarina />
  </AbsoluteFill>
);
