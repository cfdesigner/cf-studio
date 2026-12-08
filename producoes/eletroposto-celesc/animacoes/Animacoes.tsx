// Eletroposto CELESC: animações de apoio do vídeo de encerramento (fundo transparente, 1920x1080, 30 fps).
// Linguagem verde da série + Nunito Sans. Cada animação é um bloco do roteiro (texto exatamente como no roteiro).
// Para colocar por cima do take: reduzir/posicionar na edição numa área livre (nunca na frente do rosto).
import React from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, spring, useCurrentFrame } from "remotion";
import "../grafico-frota/fontesLocais";
import { fontFamilies } from "../../../design-systems/certi/tokens";
import { Icone, NomeIcone, raio } from "./Icones";

const FPS = 30;
const s = (seg: number) => Math.round(seg * FPS);
const VERDE = "#50f540";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const saida = Easing.bezier(0, 0, 0.58, 1);
const SOMBRA = "0 2px 12px rgba(0,0,0,0.5)";
const F = fontFamilies.sans;

/** Progresso 0→1 começando em `em` (s), com duração `dur` (s). */
const useP = (em: number, dur = 0.5, easing: (t: number) => number = saida) => {
  const f = useCurrentFrame();
  return interpolate(f, [s(em), s(em + dur)], [0, 1], { ...clamp, easing });
};
/** Opacidade de saída (1→0) entre `de` e `ate` (s). */
const useSai = (de: number, ate: number) => {
  const f = useCurrentFrame();
  return interpolate(f, [s(de), s(ate)], [1, 0], clamp);
};
/** Entrada de baixo para cima com mola (bounce curto): devolve deslocamento e opacidade. */
const useEntra = (em: number, dist = 60, damping = 12) => {
  const f = useCurrentFrame();
  const m = spring({ frame: f - s(em), fps: FPS, config: { damping, stiffness: 150, mass: 0.9 } });
  const op = interpolate(f, [s(em), s(em + 0.2)], [0, 1], clamp);
  return { y: (1 - m) * dist, op };
};
const fmt = (n: number) => Math.round(n).toLocaleString("pt-BR");

/** Entra de baixo com fade. */
const Sobe: React.FC<{ em: number; dur?: number; dist?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ em, dist = 26, children, style }) => {
  const e = useEntra(em, Math.max(dist, 44));
  return <div style={{ ...style, opacity: e.op, transform: `translateY(${e.y}px)` }}>{children}</div>;
};

const Rotulo: React.FC<{ children: React.ReactNode; peso?: number; tam?: number; cor?: string; caixaAlta?: boolean; espaco?: string }> = ({ children, peso = 700, tam = 28, cor = "#fff", caixaAlta = false, espaco = "0.02em" }) => (
  <div style={{ fontFamily: F, fontWeight: peso, fontSize: tam, color: cor, textShadow: SOMBRA, letterSpacing: espaco, textTransform: caixaAlta ? "uppercase" : "none", textAlign: "center", lineHeight: 1.1 }}>{children}</div>
);

const COLS = [360, 760, 1160, 1560]; // quatro colunas centradas

// ---------------------------------------------------------------------------------------------
// 1) Tipos de veículo: os quatro ícones e, no fim, os que entram na frota contada em SC (definição dos tipos; a animação está mais abaixo)
// ---------------------------------------------------------------------------------------------
const TIPOS: { nome: NomeIcone; rotulo: string }[] = [
  { nome: "combustao", rotulo: "Combustão interna" },
  { nome: "hibrido", rotulo: "Híbrido" },
  { nome: "plugin", rotulo: "Plug-in híbrido" },
  { nome: "eletrico", rotulo: "Elétrico puro" },
];
// ---------------------------------------------------------------------------------------------
// 2) Pilares: conectividade, flexibilidade, localização e confiabilidade
// ---------------------------------------------------------------------------------------------
const PILARES: { nome: NomeIcone; rotulo: string }[] = [
  { nome: "localizacao", rotulo: "Localização" },
  { nome: "flexibilidade", rotulo: "Flexibilidade" },
  { nome: "confiabilidade", rotulo: "Confiabilidade" },
  { nome: "conectividade", rotulo: "Conectividade" },
];
const Pilares: React.FC = () => {
  const sai = useSai(6.2, 6.8);
  // a linha avança junto com os ícones: chega a cada coluna quando o ícone dela entra
  const f = useCurrentFrame();
  const W = COLS[3] - COLS[0] + 320;
  const alvo = COLS.map((c) => (c + 160 - (COLS[0] - 160)) / W);
  const t = [0, 1, 2, 3].map((i) => 0.6 + i * 0.9);
  const linha = interpolate(
    f,
    [t[0], t[0] + 0.7, t[1], t[1] + 0.7, t[2], t[2] + 0.7, t[3], t[3] + 0.7].map(s),
    [0, alvo[0], alvo[0], alvo[1], alvo[1], alvo[2], alvo[2], alvo[3]],
    { ...clamp, easing: Easing.inOut(Easing.cubic) },
  );
  return (
    <AbsoluteFill style={{ opacity: sai, transform: `translateY(${(1 - sai) * 18}px)` }}>
      <div style={{ position: "absolute", left: COLS[0] - 160, top: 650, width: COLS[3] - COLS[0] + 320, height: 2, background: "rgba(255,255,255,0.35)", transformOrigin: "left", transform: `scaleX(${linha})` }} />
      {PILARES.map((t, i) => {
        const e = useEntra(0.6 + i * 0.9, 70);
        return (
          <div key={t.nome} style={{ position: "absolute", left: COLS[i] - 160, top: 380, width: 320, opacity: e.op, transform: `translateY(${e.y}px)`, display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
            <Icone nome={t.nome} size={170} acento={VERDE} />
            <Rotulo peso={800} tam={26} caixaAlta espaco="0.14em">{t.rotulo}</Rotulo>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------
// 3) Fluxo da tarifação: ENERGIA → RECARGA → PAGAMENTO → OPERAÇÃO
// ---------------------------------------------------------------------------------------------
const Glifo: React.FC<{ tipo: number; cor: string }> = ({ tipo, cor }) => {
  const c = { stroke: cor, strokeWidth: 3, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  if (tipo === 0) return <svg width={72} height={72} viewBox="0 0 64 64"><polygon points={raio(32, 32, 1.5)} {...c} /></svg>;
  if (tipo === 1) return <svg width={72} height={72} viewBox="0 0 64 64"><path d="M23 6v14M41 6v14M14 20h36v8a18 18 0 0 1-36 0zM32 46v14" {...c} /></svg>;
  if (tipo === 2)
    return (
      <svg width={72} height={72} viewBox="0 0 64 64">
        <rect x={10} y={10} width={18} height={18} rx={2} {...c} /><rect x={36} y={10} width={18} height={18} rx={2} {...c} /><rect x={10} y={36} width={18} height={18} rx={2} {...c} />
        <path d="M38 38h6v6h-6zM48 46h6v8h-8M38 52h2" {...c} />
      </svg>
    );
  const dentes = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4;
    return `M${32 + Math.cos(a) * 17} ${32 + Math.sin(a) * 17}L${32 + Math.cos(a) * 24} ${32 + Math.sin(a) * 24}`;
  }).join("");
  return <svg width={72} height={72} viewBox="0 0 64 64"><circle cx={32} cy={32} r={9} {...c} /><circle cx={32} cy={32} r={17} {...c} /><path d={dentes} {...c} /></svg>;
};
const FLUXO = ["ENERGIA", "RECARGA", "PAGAMENTO", "OPERAÇÃO"];
const FluxoTarifacao: React.FC = () => {
  const f = useCurrentFrame();
  const sai = useSai(6.2, 6.8);
  return (
    <AbsoluteFill style={{ opacity: sai, transform: `translateY(${(1 - sai) * 18}px)` }}>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0 }}>
        {FLUXO.slice(0, 3).map((_, i) => {
          const ini = 0.9 + i * 1.3;
          const p = interpolate(f, [s(ini), s(ini + 1.0)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
          const x1 = COLS[i] + 74, x2 = COLS[i + 1] - 74;
          return (
            <g key={i}>
              <line x1={x1} y1={520} x2={x2} y2={520} stroke="rgba(255,255,255,0.3)" strokeWidth={2} />
              <line x1={x1} y1={520} x2={x1 + (x2 - x1) * p} y2={520} stroke={VERDE} strokeWidth={3} style={{ filter: "drop-shadow(0 0 6px rgba(80,245,64,0.7))" }} />
              <path d={`M${x2 - 14} 508L${x2} 520L${x2 - 14} 532`} fill="none" stroke={VERDE} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" opacity={p > 0.95 ? 1 : 0} />
              {p > 0 && p < 1 && <circle cx={x1 + (x2 - x1) * p} cy={520} r={7} fill="#fff" style={{ filter: "drop-shadow(0 0 8px #fff)" }} />}
            </g>
          );
        })}
      </svg>
      {FLUXO.map((nome, i) => {
        const e = useEntra(0.3 + (i === 0 ? 0 : 0.9 + (i - 1) * 1.3 + 0.8), 60);
        const acende = useP(i === 0 ? 0.4 : 0.9 + (i - 1) * 1.3 + 1.0, 0.4);
        return (
          <div key={nome} style={{ position: "absolute", left: COLS[i] - 150, top: 520 - 74, width: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 30, opacity: e.op, transform: `translateY(${e.y}px)` }}>
            <div style={{ width: 148, height: 148, borderRadius: 74, border: `2.5px solid ${acende > 0.5 ? VERDE : "rgba(255,255,255,0.6)"}`, background: `rgba(80,245,64,${0.12 * acende})`, boxShadow: `0 0 ${24 * acende}px rgba(80,245,64,${0.45 * acende})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Glifo tipo={i} cor={acende > 0.5 ? VERDE : "#fff"} />
            </div>
            <Rotulo peso={800} tam={26} caixaAlta espaco="0.16em">{nome}</Rotulo>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------
// 4) Da recarga gratuita à tarifa: linha do tempo 2015 → setembro de 2024 → hoje
// ---------------------------------------------------------------------------------------------
const X0 = 280, X1 = 1640; // 2015.0 → 2026.5
const xAno = (a: number) => X0 + ((a - 2015) / 11.5) * (X1 - X0);
const GratuitoTarifa: React.FC = () => {
  const eixo = useP(0.2, 0.8);
  const gratis = useP(0.9, 3.0, Easing.inOut(Easing.cubic));
  const marco = useP(4.1, 0.5);
  const eMarco = useEntra(4.1, 50);
  const tarifa = useP(4.6, 1.0, Easing.inOut(Easing.cubic));
  const sai = useSai(7.2, 7.8);
  const xMarco = xAno(2024.67);
  const Y = 560;
  return (
    <AbsoluteFill style={{ opacity: sai, transform: `translateY(${(1 - sai) * 18}px)` }}>
      <div style={{ position: "absolute", left: X0, top: Y + 8, width: (X1 - X0) * eixo, height: 2, background: "rgba(255,255,255,0.35)" }} />
      {[2015, 2020, 2024, 2026].map((a) => (
        <div key={a} style={{ position: "absolute", left: xAno(a === 2024 ? 2024.0 : a) - 50, top: Y + 30, width: 100, opacity: eixo }}>
          <Rotulo peso={300} tam={22} cor="rgba(255,255,255,0.8)">{a}</Rotulo>
        </div>
      ))}
      {/* barra gratuita */}
      <div style={{ position: "absolute", left: X0, top: Y - 14, width: (xMarco - X0) * gratis, height: 22, borderRadius: 11, background: "#fff", boxShadow: "0 0 14px rgba(255,255,255,0.35)" }} />
      <Sobe em={1.2} style={{ position: "absolute", left: X0, top: Y - 90 }}>
        <Rotulo peso={800} tam={26} caixaAlta espaco="0.14em">Recarga gratuita</Rotulo>
      </Sobe>
      <Sobe em={1.6} style={{ position: "absolute", left: X0, top: Y - 54 }}>
        <div style={{ fontFamily: F, fontWeight: 300, fontSize: 24, color: "#fff", textShadow: SOMBRA }}>quase dez anos de serviço gratuito</div>
      </Sobe>
      {/* marco */}
      <div style={{ position: "absolute", left: xMarco - 1, top: Y - 150, width: 2, height: 190 * marco, background: VERDE, boxShadow: "0 0 8px rgba(80,245,64,0.7)" }} />
      <div style={{ position: "absolute", left: xMarco - 200, top: Y - 215, width: 400, opacity: eMarco.op, transform: `translateY(${eMarco.y}px)` }}>
        <div style={{ whiteSpace: "nowrap" }}><Rotulo peso={800} tam={30} cor={VERDE}>setembro de 2024</Rotulo></div>
        <div style={{ height: 6 }} />
        <Rotulo peso={300} tam={24}>início da cobrança</Rotulo>
      </div>
      {/* barra tarifada */}
      <div style={{ position: "absolute", left: xMarco, top: Y - 14, width: (xAno(2026.5) - xMarco) * tarifa, height: 22, borderRadius: 11, background: VERDE, boxShadow: "0 0 18px rgba(80,245,64,0.6)" }} />
      <Sobe em={5.4} style={{ position: "absolute", left: xMarco - 40, top: Y + 80 }}>
        <Rotulo peso={800} tam={26} caixaAlta espaco="0.14em" cor={VERDE}>Recarga tarifada</Rotulo>
      </Sobe>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------
// 5) P&D → Modelo de negócio → Operação
// ---------------------------------------------------------------------------------------------
const PdNegocio: React.FC = () => {
  const sai = useSai(5.2, 5.8);
  const itens = ["P&D", "Modelo de negócio", "Operação"];
  return (
    <AbsoluteFill style={{ opacity: sai, transform: `translateY(${(1 - sai) * 18}px)`, alignItems: "center", justifyContent: "center", flexDirection: "row", gap: 40 }}>
      {itens.map((t, i) => {
        const e = useEntra(0.3 + i * 1.3, 60);
        const ativo = useP(0.3 + i * 1.3 + 0.2, 0.5);
        const seta = useP(0.3 + i * 1.3 + 0.9, 0.5);
        return (
          <React.Fragment key={t}>
            <div style={{ opacity: e.op, transform: `translateY(${e.y}px)`, fontFamily: F, fontSize: 70, fontWeight: i === 2 ? 900 : 300, color: i === 2 && ativo > 0.5 ? VERDE : "#fff", textShadow: SOMBRA, letterSpacing: "0.01em", whiteSpace: "nowrap" }}>{t}</div>
            {i < 2 && (
              <svg width={150} height={40} viewBox="0 0 150 40" style={{ overflow: "visible" }}>
                <line x1={0} y1={20} x2={140 * seta} y2={20} stroke={VERDE} strokeWidth={3.5} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 6px rgba(80,245,64,0.7))" }} />
                <path d="M126 8L142 20L126 32" fill="none" stroke={VERDE} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" opacity={seta > 0.95 ? 1 : 0} />
              </svg>
            )}
          </React.Fragment>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------
// 6) Números da rede: 39 estações · 30 municípios · mais de 1.500 km
// ---------------------------------------------------------------------------------------------
const Contador: React.FC<{ alvo: number; em: number; dur?: number; sufixo?: string }> = ({ alvo, em, dur = 1.6, sufixo = "" }) => {
  const p = useP(em, dur, Easing.out(Easing.cubic));
  return <>{fmt(alvo * p)}{sufixo}</>;
};
const NumerosRede: React.FC = () => {
  const sai = useSai(5.2, 5.8);
  const col = [{ v: 39, r: "estações", pre: "" }, { v: 30, r: "municípios", pre: "" }, { v: 1500, r: "km de território conectado", pre: "mais de" }];
  const xs = [380, 960, 1540];
  return (
    <AbsoluteFill style={{ opacity: sai, transform: `translateY(${(1 - sai) * 18}px)` }}>
      {col.map((c, i) => {
        const e = useEntra(0.3 + i * 0.5, 70);
        return (
          <div key={c.r} style={{ position: "absolute", left: xs[i] - 260, top: 380, width: 520, display: "flex", flexDirection: "column", alignItems: "center", opacity: e.op, transform: `translateY(${e.y}px)` }}>
            <div style={{ height: 34 }}>{c.pre && <Rotulo peso={300} tam={28} caixaAlta espaco="0.08em">{c.pre}</Rotulo>}</div>
            <div style={{ fontFamily: F, fontWeight: 900, fontSize: 190, lineHeight: 0.95, color: VERDE, textShadow: `${SOMBRA}, 0 0 28px rgba(80,245,64,0.35)`, fontVariantNumeric: "tabular-nums" }}>
              <Contador alvo={c.v} em={0.5 + i * 0.5} />
            </div>
            <div style={{ height: 14 }} />
            <Rotulo peso={700} tam={28} caixaAlta espaco="0.12em">{c.r}</Rotulo>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------
// 7) Resultados (valores ainda em aberto: [XX] a confirmar com a MoVE; entram por parâmetro)
// ---------------------------------------------------------------------------------------------
type ValorXX = number | undefined;
const ValorGrande: React.FC<{ v: ValorXX; em: number; prefixo?: string }> = ({ v, em, prefixo = "" }) => {
  const p = useP(em, 1.5, Easing.out(Easing.cubic));
  return <>{prefixo}{v === undefined ? "XX" : fmt(v * p)}</>;
};
const Resultados: React.FC<{ recargas?: ValorXX; mwh?: ValorXX; usuarios?: ValorXX; receita?: ValorXX; estacoes?: ValorXX }> = ({ recargas, mwh, usuarios, receita, estacoes }) => {
  const sai = useSai(7.2, 7.8);
  const itens = [
    { v: recargas, r: "RECARGAS" },
    { v: mwh, r: "MWh FORNECIDOS" },
    { v: usuarios, r: "USUÁRIOS ATENDIDOS" },
  ];
  const xs = [380, 960, 1540];
  const linha = useP(3.4, 0.6);
  const seta = useP(4.0, 0.6);
  const eRec = useEntra(3.4, 50);
  return (
    <AbsoluteFill style={{ opacity: sai, transform: `translateY(${(1 - sai) * 18}px)` }}>
      {itens.map((c, i) => {
        const e = useEntra(0.3 + i * 0.6, 70);
        return (
          <div key={c.r} style={{ position: "absolute", left: xs[i] - 260, top: 300, width: 520, display: "flex", flexDirection: "column", alignItems: "center", opacity: e.op, transform: `translateY(${e.y}px)` }}>
            <div style={{ fontFamily: F, fontWeight: 900, fontSize: 150, lineHeight: 0.95, color: VERDE, textShadow: `${SOMBRA}, 0 0 28px rgba(80,245,64,0.35)`, fontVariantNumeric: "tabular-nums" }}>
              <ValorGrande v={c.v} em={0.6 + i * 0.6} />
            </div>
            <div style={{ height: 12 }} />
            <Rotulo peso={700} tam={28} espaco="0.12em">{c.r}</Rotulo>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 460, top: 640, width: 1000, height: 2, background: "rgba(255,255,255,0.35)", transformOrigin: "center", transform: `scaleX(${linha})` }} />
      <div style={{ position: "absolute", left: 300, top: 690, width: 1320, display: "flex", alignItems: "center", justifyContent: "center", gap: 44, opacity: Math.min(linha, eRec.op), transform: `translateY(${eRec.y}px)` }}>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 84, color: VERDE, textShadow: SOMBRA, whiteSpace: "nowrap" }}>
          <ValorGrande v={receita} em={3.6} prefixo="R$ " />
        </div>
        <Rotulo peso={300} tam={26}>em receita</Rotulo>
        <svg width={120} height={36} viewBox="0 0 120 36" style={{ overflow: "visible" }}>
          <line x1={0} y1={18} x2={108 * seta} y2={18} stroke={VERDE} strokeWidth={3.5} strokeLinecap="round" />
          <path d="M94 6L110 18L94 30" fill="none" stroke={VERDE} strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" opacity={seta > 0.95 ? 1 : 0} />
        </svg>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 84, color: VERDE, textShadow: SOMBRA, whiteSpace: "nowrap" }}>
          <ValorGrande v={estacoes} em={4.2} />
        </div>
        <Rotulo peso={300} tam={26}>novas estações</Rotulo>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------
// 8) Abertura: título + 2015
// ---------------------------------------------------------------------------------------------
const Abertura: React.FC = () => {
  const sai = useSai(6.4, 7.0);
  const saiTitulo = useSai(3.5, 4.0); // o título some quando o 2015 entra
  return (
    <AbsoluteFill style={{ opacity: sai, transform: `translateY(${(1 - sai) * 18}px)` }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 360, display: "flex", flexDirection: "column", alignItems: "center", opacity: saiTitulo, transform: `translateY(${(1 - saiTitulo) * 18}px)` }}>
        <Sobe em={0.4} dist={14}>
          <div style={{ fontFamily: F, fontWeight: 300, fontSize: 76, color: "#fff", textShadow: SOMBRA, lineHeight: 1.05 }}>O que começou como pesquisa</div>
        </Sobe>
        <div style={{ overflow: "hidden", paddingTop: 14 }}>
          <Sobe em={1.1} dist={90} dur={0.7}>
            <div style={{ fontFamily: F, fontWeight: 900, fontSize: 150, color: VERDE, textShadow: `${SOMBRA}, 0 0 30px rgba(80,245,64,0.35)`, lineHeight: 0.95 }}>virou caminho</div>
          </Sobe>
        </div>
      </div>
      <Sobe em={3.6} style={{ position: "absolute", left: 200, top: 800 }}>
        <div style={{ fontFamily: F, fontWeight: 900, fontSize: 120, color: VERDE, textShadow: SOMBRA, lineHeight: 0.9 }}>2015</div>
        <div style={{ height: 10 }} />
        <div style={{ fontFamily: F, fontWeight: 300, fontSize: 28, color: "#fff", textShadow: SOMBRA }}>Início do Projeto Eletroposto CELESC</div>
      </Sobe>
    </AbsoluteFill>
  );
};


// ---------------------------------------------------------------------------------------------
// Versão com mais motion: entradas em mola (bounce), pulso no destaque
// ---------------------------------------------------------------------------------------------
/** Mola 0→1 (passa de 1 e assenta) começando em `em` (s). */
const useMola = (em: number, damping = 9, stiffness = 150, mass = 0.9) => {
  const f = useCurrentFrame();
  return spring({ frame: f - s(em), fps: FPS, config: { damping, stiffness, mass } });
};
const TiposVeiculosBounce: React.FC = () => {
  const f = useCurrentFrame();
  const dest = useP(3.6, 0.5);
  const fio = useP(3.9, 0.5);
  const legenda = useMola(4.1, 13, 150);
  const sai = interpolate(f, [s(5.4), s(6.0)], [1, 0], clamp);
  const saiY = interpolate(f, [s(5.4), s(6.0)], [0, 18], clamp);
  return (
    <AbsoluteFill style={{ opacity: sai, transform: `translateY(${saiY}px)` }}>
      {TIPOS.map((t, i) => {
        const em = 0.3 + i * 0.4;
        const m = useMola(em, 12, 150); // sobe de baixo e assenta com um pequeno bounce
        const l = useMola(em + 0.15, 13, 150);
        const op = interpolate(f, [s(em), s(em + 0.2)], [0, 1], clamp);
        const conta = i >= 2;
        const apaga = conta ? 1 : 1 - 0.65 * dest;
        const verde = conta && dest > 0;
        return (
          <div key={t.nome} style={{ position: "absolute", left: COLS[i] - 160, top: 380, width: 320, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, opacity: op * apaga }}>
            <div style={{ transform: `translateY(${(1 - m) * 70}px)`, filter: verde ? `drop-shadow(0 0 ${12 * dest}px rgba(80,245,64,0.6))` : "none" }}>
              <Icone nome={t.nome} size={190} cor={verde ? VERDE : "#fff"} />
            </div>
            <div style={{ transform: `translateY(${(1 - l) * 46}px)`, opacity: Math.min(1, l * 1.6) }}>
              <Rotulo peso={700} tam={30} cor={verde && dest > 0.5 ? VERDE : "#fff"}>{t.rotulo}</Rotulo>
            </div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: COLS[2] - 160, width: COLS[3] - COLS[2] + 320, top: 690, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <div style={{ height: 2, width: `${fio * 100}%`, background: VERDE, boxShadow: "0 0 8px rgba(80,245,64,0.6)" }} />
        <div style={{ opacity: Math.min(1, legenda * 1.5), transform: `translateY(${(1 - legenda) * 32}px)` }}>
          <Rotulo peso={300} tam={26}>Frota de elétricos e híbridos plug-in</Rotulo>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------------------------
// 9) Crescimento de veículos elétricos e híbridos: curva do Brasil (ABVE) e de Santa Catarina (ZION/SENATRAN)
// ---------------------------------------------------------------------------------------------
type Pt = { x: number; rot: string; v: number; txt?: string; sub?: string };
const GX0 = 300, GX1 = 1560, GY0 = 800, GYT = 440;
const Curva: React.FC<{ id: string; topo: string; base: string; pts: Pt[]; fonte: string; nota?: string; fim: number }> = ({ id, topo, base, pts, fonte, nota, fim }) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const sai = useSai(fim - 0.5, fim);
  const x0 = pts[0].x, x1 = pts[pts.length - 1].x;
  const vmax = Math.max(...pts.map((p) => p.v));
  const X = (a: number) => GX0 + ((a - x0) / (x1 - x0)) * (GX1 - GX0);
  const Y = (v: number) => GY0 - (v / vmax) * (GY0 - GYT);
  const tk = pts.map((_, k) => 1.4 + k * 0.95);
  // posição da frente da linha: parte do ponto anterior e chega ao próximo
  let fx = X(pts[0].x);
  for (let k = 1; k < pts.length; k++) {
    if (t > tk[k]) { fx = X(pts[k].x); continue; }
    const u = Math.min(1, Math.max(0, (t - tk[k - 1] - 0.12) / (tk[k] - tk[k - 1] - 0.12)));
    const e = Easing.inOut(Easing.cubic)(u);
    fx = X(pts[k - 1].x) + (X(pts[k].x) - X(pts[k - 1].x)) * e;
    break;
  }
  const linha = pts.map((p, k) => `${k === 0 ? "M" : "L"}${X(p.x)} ${Y(p.v)}`).join("");
  const area = `${linha}L${X(x1)} ${GY0}L${X(x0)} ${GY0}Z`;
  const eixo = interpolate(f, [s(0.6), s(1.4)], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  return (
    <AbsoluteFill style={{ opacity: sai, transform: `translateY(${(1 - sai) * 18}px)` }}>
      <div style={{ position: "absolute", left: GX0, top: 150 }}>
        <Sobe em={0.2} dist={14}>
          <div style={{ fontFamily: F, fontWeight: 800, fontSize: 26, letterSpacing: "0.16em", color: VERDE, textTransform: "uppercase", textShadow: SOMBRA }}>{topo}</div>
        </Sobe>
        <div style={{ overflow: "hidden", paddingTop: 14 }}>
          <Sobe em={0.5} dist={60}>
            <div style={{ fontFamily: F, fontWeight: 300, fontSize: 48, color: "#fff", lineHeight: 1.05, textShadow: SOMBRA }}>{base}</div>
          </Sobe>
        </div>
      </div>
      <svg width={1920} height={1080} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
        <defs>
          <clipPath id={`clip-${id}`}><rect x={0} y={0} width={fx} height={1080} /></clipPath>
          <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={VERDE} stopOpacity={0.3} /><stop offset="1" stopColor={VERDE} stopOpacity={0} /></linearGradient>
        </defs>
        <line x1={GX0 - 20} y1={GY0} x2={GX0 - 20 + (GX1 - GX0 + 40) * eixo} y2={GY0} stroke="rgba(255,255,255,0.4)" strokeWidth={2} />
        <g clipPath={`url(#clip-${id})`}>
          <path d={area} fill={`url(#grad-${id})`} />
          <path d={linha} fill="none" stroke={VERDE} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" style={{ filter: "drop-shadow(0 0 8px rgba(80,245,64,0.6))" }} />
        </g>
        {pts.map((p, k) => {
          const ultimo = k === pts.length - 1;
          const m = spring({ frame: f - s(tk[k]), fps: FPS, config: { damping: 12, stiffness: 160, mass: 0.9 } });
          const op = interpolate(f, [s(tk[k]), s(tk[k] + 0.15)], [0, 1], clamp);
          const anel = interpolate(f, [s(tk[k] + 0.1), s(tk[k] + 0.9)], [0, 1], clamp);
          const cx = X(p.x), cy = Y(p.v);
          const contar = ultimo ? interpolate(f, [s(tk[k]), s(tk[k] + 1.3)], [0, 1], { ...clamp, easing: Easing.out(Easing.cubic) }) : 1;
          const rotulo = p.txt ?? fmt(p.v);
          const valor = ultimo && p.txt === undefined ? fmt(p.v * contar) : rotulo;
          const valorMil = ultimo && p.txt !== undefined ? `${Math.round(parseInt(p.txt, 10) * contar)} mil` : valor;
          return (
            <g key={k} opacity={op}>
              <line x1={cx} y1={cy + 10} x2={cx} y2={GY0} stroke="rgba(255,255,255,0.16)" strokeWidth={1.5} strokeDasharray="4 6" />
              {ultimo && <circle cx={cx} cy={cy} r={12 + anel * 30} fill="none" stroke={VERDE} strokeWidth={2} opacity={(1 - anel) * 0.8} />}
              <circle cx={cx} cy={cy} r={(ultimo ? 14 : 9) * Math.max(0, m)} fill={ultimo ? VERDE : "#0b1a14"} stroke={ultimo ? "#fff" : VERDE} strokeWidth={ultimo ? 3 : 3.5} style={{ filter: ultimo ? "drop-shadow(0 0 10px rgba(80,245,64,0.8))" : "none" }} />
              <text x={cx} y={cy - (ultimo ? 40 : 28) + (1 - m) * 40} textAnchor="middle" style={{ fontFamily: F, fontWeight: ultimo ? 900 : 700, fontSize: ultimo ? 58 : 27, fill: ultimo ? VERDE : "#fff", paintOrder: "stroke", stroke: "rgba(0,0,0,0.55)", strokeWidth: 4, strokeLinejoin: "round", fontVariantNumeric: "tabular-nums" }}>{valorMil}</text>
              <text x={cx} y={GY0 + 44 + (1 - m) * 30} textAnchor="middle" style={{ fontFamily: F, fontWeight: 300, fontSize: 25, fill: "#fff", paintOrder: "stroke", stroke: "rgba(0,0,0,0.5)", strokeWidth: 3, strokeLinejoin: "round" }}>{p.rot}</text>
              {p.sub && <text x={cx} y={GY0 + 74 + (1 - m) * 30} textAnchor="middle" style={{ fontFamily: F, fontWeight: 300, fontSize: 19, fill: "rgba(255,255,255,0.8)", paintOrder: "stroke", stroke: "rgba(0,0,0,0.5)", strokeWidth: 3 }}>{p.sub}</text>}
            </g>
          );
        })}
      </svg>
      <Sobe em={tk[tk.length - 1] + 0.6} dist={30} style={{ position: "absolute", left: GX0, top: 930 }}>
        <div style={{ fontFamily: F, fontWeight: 300, fontSize: 20, color: "rgba(255,255,255,0.8)", textShadow: SOMBRA }}>Fonte: {fonte}</div>
      </Sobe>
      {nota && (
        <Sobe em={tk[tk.length - 1] + 0.9} dist={30} style={{ position: "absolute", left: GX0, top: 962 }}>
          <div style={{ fontFamily: F, fontWeight: 300, fontSize: 20, color: "rgba(255,255,255,0.8)", textShadow: SOMBRA }}>{nota}</div>
        </Sobe>
      )}
    </AbsoluteFill>
  );
};
const CRESC_BRASIL: Pt[] = [
  { x: 2015, rot: "2015", v: 846 },
  { x: 2020, rot: "2020", v: 19745 },
  { x: 2022, rot: "2022", v: 49245 },
  { x: 2024, rot: "2024", v: 177358 },
  { x: 2025, rot: "2025", v: 223912 },
  { x: 2026, rot: "2026", sub: "até outubro", v: 436000, txt: "436" },
];
const CRESC_SC: Pt[] = [
  { x: 2021.95, rot: "dez/2021", v: 355 },
  { x: 2022.95, rot: "dez/2022", v: 898 },
  { x: 2023.95, rot: "dez/2023", v: 2725 },
  { x: 2024.95, rot: "dez/2024", v: 8268 },
  { x: 2025.95, rot: "dez/2025", v: 15329 },
  { x: 2026.6, rot: "ago/2026", v: 23787 },
];
const CrescimentoVeiculos: React.FC = () => (
  <AbsoluteFill>
    <Sequence from={0} durationInFrames={s(8.6)}>
      <Curva id="br" topo="Brasil" base="Veículos elétricos e híbridos emplacados por ano" pts={CRESC_BRASIL} fonte="ABVE" fim={8.4} />
    </Sequence>
    <Sequence from={s(8.8)} durationInFrames={s(9.0)}>
      <Curva id="sc" topo="Santa Catarina" base="Frota de elétricos e híbridos plug-in" pts={CRESC_SC} fonte="ZION/SENATRAN" nota="Frota eletrificada total, com os demais híbridos: 68.693 (ago/2026)" fim={8.8} />
    </Sequence>
  </AbsoluteFill>
);

export const ANIMACOES: { id: string; comp: React.FC; seg: number; nome: string }[] = [
  { id: "EletropostoAbertura", comp: Abertura, seg: 7.2, nome: "abertura" },
  { id: "EletropostoNumerosRede", comp: NumerosRede, seg: 6.0, nome: "numeros-da-rede" },
  { id: "EletropostoTiposVeiculos", comp: TiposVeiculosBounce, seg: 6.2, nome: "tipos-de-veiculo" },
  { id: "EletropostoPilares", comp: Pilares, seg: 7.0, nome: "pilares" },
  { id: "EletropostoFluxoTarifacao", comp: FluxoTarifacao, seg: 7.0, nome: "fluxo-tarifacao" },
  { id: "EletropostoGratuitoTarifa", comp: GratuitoTarifa, seg: 8.0, nome: "gratuito-tarifa" },
  { id: "EletropostoPdNegocio", comp: PdNegocio, seg: 6.0, nome: "pd-negocio-operacao" },
  { id: "EletropostoCrescimentoVeiculos", comp: CrescimentoVeiculos, seg: 18.0, nome: "crescimento-veiculos" },
  { id: "EletropostoResultados", comp: Resultados, seg: 8.0, nome: "resultados" },
];
export const framesDe = (seg: number) => Math.round(seg * FPS);
