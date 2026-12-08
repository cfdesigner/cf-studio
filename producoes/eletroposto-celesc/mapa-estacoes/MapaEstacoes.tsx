// Eletroposto CELESC: mapa de SC com as estações aparecendo (pin + nome pequeno).
// Fundo transparente, para colocar por cima de um take. Verde da série + Nunito Sans.
// Dados: gerar_dados.py (contorno IBGE de SC; posições aproximadas por município).
import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import "../grafico-frota/fontesLocais";
import { fontFamilies } from "../../../design-systems/certi/tokens";
import { CONTORNO_SC, ESTACOES } from "./dados";
import { ESTRADAS } from "./estradas";

const FPS = 30;
const s = (seg: number) => Math.round(seg * FPS);
const VERDE = "#50f540";
// Cores originais do mapa do dono (08/12/2026): azul = carregamento rápido, laranja = semirrápido.
const AZUL = "#3a8fc4";
const LARANJA = "#e0952a";
const AZUL_TXT = "#6bbcf0";
const LARANJA_TXT = "#f5b95a";
const RAPIDAS = new Set(["Celesc|Florianópolis", "Posto Ilha Bela|Florianópolis", "Posto Toniá|Alfredo Wagner", "Auto Posto Cabeçudas|Laguna", "Posto Sinuelo Sul|Araquari", "Posto Petrosimon|Maracajá", "Posto Peruzzo|Lages", "Coopercampos|Campos Novos"]);
const rapida = (e: { nome: string; mun: string }) => RAPIDAS.has(`${e.nome}|${e.mun}`);
const corDe = (e: { nome: string; mun: string }) => (rapida(e) ? AZUL : LARANJA);
const corTxt = (e: { nome: string; mun: string }) => (rapida(e) ? AZUL_TXT : LARANJA_TXT);

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const saida = Easing.bezier(0, 0, 0.58, 1);

// Estradas se desenham de Florianópolis para fora (1,6 s a 5,4 s); os pins entram quando a rede já está quase toda traçada.
export const T = { mapa: 0.2, mapaDur: 1.4, primeiro: 2.2, passo: 0.32, rotulo: 0.22, seguraAte: 12.2, sai: 0.7 };
const AMARELO = "#e6f23a"; // linha das estradas (amarelo-limão do exemplo do dono)
// Florianópolis (origem das estradas em gerar_estradas.py) e a distância de cada pin até ela, em pixels
const ORIGEM = { x: 1340.2, y: 546.1 };
// a ordem dos pins é por distância ao longo do litoral; o máximo acumulado garante uma sequência crescente
const DIST_PINS = ESTACOES.reduce<number[]>((acc, e, i) => {
  const d = Math.hypot(e.x - ORIGEM.x, e.y - ORIGEM.y);
  acc.push(Math.max(d, (acc[i - 1] ?? 0) + 0.01));
  return acc;
}, []);
/** Instante (em quadros) em que o pin mais próximo da distância d entra: a estrada cresce junto com os pins. */
const tempoNaDist = (d: number) => {
  const idx = interpolate(d, DIST_PINS, DIST_PINS.map((_, i) => i), clamp);
  return s(T.primeiro + idx * T.passo);
};
export const MAPA_ESTACOES_FRAMES = s(T.seguraAte + T.sai + 0.3);

type Rot = { a: "l" | "r"; dx: number; dy: number; lider?: boolean };
// Posição de cada rótulo em relação à ponta do pin (mesma ordem de ESTACOES: do litoral de Florianópolis para fora).
const ROT: Rot[] = [
  /* 0 Square Corporate   */ { a: "r", dx: 150, dy: -112, lider: true },
  /* 1 UFSC               */ { a: "r", dx: 150, dy: 0, lider: true },
  /* 2 Celesc             */ { a: "r", dx: 150, dy: -74, lider: true },
  /* 3 Bistek Floripa     */ { a: "r", dx: 150, dy: 38, lider: true },
  /* 4 Ilha Bela          */ { a: "r", dx: 150, dy: 76, lider: true },
  /* 5 Shopping Itaguaçu  */ { a: "l", dx: -30, dy: 40, lider: true },
  /* 6 Bistek BC          */ { a: "r", dx: 20, dy: -30 },
  /* 7 Toniá              */ { a: "l", dx: -20, dy: -30 },
  /* 8 Cabeçudas          */ { a: "r", dx: 20, dy: -30 },
  /* 9 Farol Shopping     */ { a: "l", dx: -20, dy: -30 },
  /* 10 Agricopel         */ { a: "l", dx: -20, dy: -30 },
  /* 11 Sinuelo Sul       */ { a: "r", dx: 20, dy: -30 },
  /* 12 Metropolitan      */ { a: "r", dx: 20, dy: 4 },
  /* 13 São Marcos        */ { a: "l", dx: -20, dy: -30 },
  /* 14 Petrosimon        */ { a: "l", dx: -20, dy: -30 },
  /* 15 Germânia          */ { a: "l", dx: -28, dy: -30 },
  /* 16 Peruzzo           */ { a: "l", dx: -20, dy: -30 },
  /* 17 Gaboardi          */ { a: "r", dx: 20, dy: -30 },
  /* 18 Coopercampos      */ { a: "r", dx: -20, dy: 24 },
  /* 19 Planeta           */ { a: "r", dx: 20, dy: -30 },
  /* 20 Joaçaba           */ { a: "l", dx: -22, dy: 44 },
  /* 21 Caitá             */ { a: "l", dx: -20, dy: -30 },
  /* 22 Bonno             */ { a: "r", dx: 20, dy: -30 },
];

const Mapa: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [s(T.mapa), s(T.mapa + T.mapaDur)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const fill = interpolate(f, [s(T.mapa + 0.6), s(T.mapa + T.mapaDur + 0.4)], [0, 1], clamp);
  return (
    <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
      <path d={CONTORNO_SC} fill="rgba(80,245,64,0.14)" fillOpacity={fill} stroke="none" />
      <path d={CONTORNO_SC} fill="none" stroke={VERDE} strokeWidth={2.2} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} style={{ filter: "drop-shadow(0 0 6px rgba(80,245,64,0.55))" }} />
      {ESTRADAS.map((e, i) => {
        // cada trecho começa quando entra o pin mais próximo do seu início e termina quando entra o pin mais próximo do fim
        const apaga = 0.7; // suave, para não cortar os nomes
        const ini = tempoNaDist(e.dist);
        const dur = Math.max(s(0.5), Math.min(s(2.4), tempoNaDist(e.dist + e.len) - ini));
        const p = interpolate(f, [ini, ini + dur], [0, 1], { ...clamp, easing: Easing.inOut(Easing.quad) });
        return (
          <path key={i} d={e.d} fill="none" stroke={AMARELO} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} opacity={p > 0 ? apaga : 0} style={{ filter: "drop-shadow(0 0 4px rgba(230,242,58,0.5))" }} />
        );
      })}
    </svg>
  );
};

const Pin: React.FC<{ i: number }> = ({ i }) => {
  const f = useCurrentFrame();
  const e = ESTACOES[i];
  const r = ROT[i];
  const t0 = s(T.primeiro + i * T.passo);
  const queda = interpolate(f, [t0, t0 + 11], [0, 1], { ...clamp, easing: Easing.bezier(0.3, 1.5, 0.5, 1) });
  const op = interpolate(f, [t0, t0 + 5], [0, 1], clamp);
  const anel = interpolate(f, [t0 + 8, t0 + 28], [0, 1], clamp);
  const tr = t0 + s(T.rotulo);
  const rot = interpolate(f, [tr, tr + 12], [0, 1], { ...clamp, easing: saida });
  const sai = interpolate(f, [s(T.seguraAte), s(T.seguraAte + T.sai)], [1, 0], clamp);
  const cor = corDe(e);
  const lx = e.x + r.dx;
  const ly = e.y + r.dy;
  return (
    <g opacity={sai}>
      {r.lider && (
        <line x1={e.x} y1={e.y - 30} x2={r.a === "r" ? lx - 6 : lx + 6} y2={ly + 4} stroke="rgba(255,255,255,0.45)" strokeWidth={1} opacity={rot} />
      )}
      {/* anel de pulso no ponto de queda */}
      <ellipse cx={e.x} cy={e.y} rx={6 + anel * 26} ry={2.5 + anel * 10} fill="none" stroke={cor} strokeWidth={1.6} opacity={(1 - anel) * 0.9 * (f >= t0 + 8 ? 1 : 0)} />
      <g transform={`translate(${e.x} ${e.y - (1 - queda) * 70}) scale(${0.6 + 0.4 * queda})`} opacity={op} style={{ filter: "drop-shadow(0 3px 4px rgba(0,0,0,0.45))" }}>
        <path d="M0 0 C-5 -11 -17 -22 -17 -32 A17 17 0 1 1 17 -32 C17 -22 5 -11 0 0Z" fill={cor} />
        <polygon points="2.5,-45 -8,-30 -1.5,-30 -3.5,-19 8,-34 1.5,-34" fill="#ffffff" />
      </g>
      <g opacity={rot} transform={`translate(${(r.a === "r" ? 1 : -1) * (1 - rot) * 8} 0)`}>
        <text x={lx} y={ly - 4} textAnchor={r.a === "r" ? "start" : "end"} style={{ fontFamily: fontFamilies.sans, fontWeight: 700, fontSize: 19, fill: "#fff", paintOrder: "stroke", stroke: "rgba(0,0,0,0.55)", strokeWidth: 3.5, strokeLinejoin: "round" }}>
          {e.nome}
        </text>
        <text x={lx} y={ly + 15} textAnchor={r.a === "r" ? "start" : "end"} style={{ fontFamily: fontFamilies.sans, fontWeight: 800, fontSize: 13, letterSpacing: "0.12em", fill: corTxt(e), textTransform: "uppercase", paintOrder: "stroke", stroke: "rgba(0,0,0,0.55)", strokeWidth: 3, strokeLinejoin: "round" }}>
          {e.mun}
        </text>
      </g>
    </g>
  );
};


/** Legenda pequena no canto inferior esquerdo: entra junto com os primeiros pins. */
const Legenda: React.FC = () => {
  const f = useCurrentFrame();
  const em = s(T.primeiro + 0.2);
  const p = interpolate(f, [em, em + 14], [0, 1], { ...clamp, easing: saida });
  const sai = interpolate(f, [s(T.seguraAte), s(T.seguraAte + T.sai)], [1, 0], clamp);
  const item = (cor: string, texto: string, y: number) => (
    <g transform={`translate(0 ${y})`}>
      <g transform="translate(14 22) scale(0.62)">
        <path d="M0 0 C-5 -11 -17 -22 -17 -32 A17 17 0 1 1 17 -32 C17 -22 5 -11 0 0Z" fill={cor} />
        <polygon points="2.5,-45 -8,-30 -1.5,-30 -3.5,-19 8,-34 1.5,-34" fill="#ffffff" />
      </g>
      <text x={38} y={16} style={{ fontFamily: fontFamilies.sans, fontWeight: 700, fontSize: 21, fill: "#fff", paintOrder: "stroke", stroke: "rgba(0,0,0,0.55)", strokeWidth: 3.5, strokeLinejoin: "round" }}>{texto}</text>
    </g>
  );
  return (
    <g transform={`translate(150 ${930 + (1 - p) * 14})`} opacity={p * sai}>
      {item(AZUL, "Carregamento rápido", 0)}
      {item(LARANJA, "Carregamento semirrápido", 36)}
    </g>
  );
};

/** Versão sem fundo (alpha), para pôr por cima do take. */
export const MapaEstacoes: React.FC = () => {
  const f = useCurrentFrame();
  const sai = interpolate(f, [s(T.seguraAte), s(T.seguraAte + T.sai)], [1, 0], clamp);
  return (
    <AbsoluteFill>
      <div style={{ opacity: sai }}>
        <Mapa />
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {ESTACOES.map((_, i) => (
          <Pin key={i} i={i} />
        ))}
        <Legenda />
      </svg>
    </AbsoluteFill>
  );
};

/** Prévia sobre fundo escuro, só para conferir. */
export const MapaEstacoesPrevia: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 40% 45%, #1b3a2a 0%, #0b1a14 70%)" }}>
    <MapaEstacoes />
  </AbsoluteFill>
);
